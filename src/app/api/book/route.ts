import { BUSINESS } from "@/lib/constants";
import { insertAppointment } from "@/lib/supabase";
import type { ApiResponse, BookingPayload } from "@/lib/types";
import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import twilio from "twilio";

function validatePayload(body: unknown): BookingPayload | null {
  if (!body || typeof body !== "object") return null;
  const b = body as Record<string, unknown>;
  if (
    typeof b.name !== "string" ||
    !b.name.trim() ||
    typeof b.phone !== "string" ||
    !b.phone.trim() ||
    typeof b.service !== "string" ||
    !b.service.trim() ||
    typeof b.date !== "string" ||
    !b.date.trim()
  ) {
    return null;
  }
  return {
    name: b.name.trim(),
    phone: b.phone.trim(),
    service: b.service.trim(),
    date: b.date.trim(),
    email: typeof b.email === "string" ? b.email.trim() : undefined,
    message: typeof b.message === "string" ? b.message.trim() : undefined,
  };
}

function formatDate(dateStr: string): string {
  try {
    return new Date(dateStr + "T12:00:00").toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return dateStr;
  }
}

async function sendOwnerSms(booking: BookingPayload): Promise<void> {
  const accountSid = process.env.TWILIO_ACCOUNT_SID;
  const authToken = process.env.TWILIO_AUTH_TOKEN;
  const from = process.env.TWILIO_PHONE_NUMBER;
  const to = process.env.SHOP_OWNER_PHONE ?? BUSINESS.phone;

  if (!accountSid || !authToken || !from) {
    console.warn("Twilio not configured — skipping SMS");
    return;
  }

  const client = twilio(accountSid, authToken);
  const body = [
    "NEW APPOINTMENT — CM Transmission",
    `Name: ${booking.name}`,
    `Phone: ${booking.phone}`,
    `Service: ${booking.service}`,
    `Date: ${formatDate(booking.date)}`,
    booking.message ? `Notes: ${booking.message}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  await client.messages.create({ body, from, to });
}

function buildCustomerEmail(
  booking: BookingPayload,
  formattedDate: string,
  ref: string
): string {
  return [
    '<div style="font-family:system-ui,sans-serif;max-width:560px;margin:0 auto;">',
    '<h1 style="color:#ff6b1a;">Appointment Request Received</h1>',
    `<p>Hi ${booking.name},</p>`,
    `<p>Thank you for choosing <strong>${BUSINESS.name}</strong>. We have received your request:</p>`,
    "<ul>",
    `<li><strong>Service:</strong> ${booking.service}</li>`,
    `<li><strong>Preferred Date:</strong> ${formattedDate}</li>`,
    `<li><strong>Reference:</strong> ${ref}</li>`,
    "</ul>",
    `<p>Our team will call <strong>${booking.phone}</strong> shortly to confirm your time slot.</p>`,
    `<p style="color:#666;">${BUSINESS.address.full} · ${BUSINESS.phoneDisplay}</p>`,
    "</div>",
  ].join("");
}

function buildShopEmail(
  booking: BookingPayload,
  formattedDate: string,
  appointmentId: string
): string {
  return [
    '<div style="font-family:system-ui,sans-serif;">',
    "<h2>New Online Booking</h2>",
    `<p><strong>Name:</strong> ${booking.name}</p>`,
    `<p><strong>Phone:</strong> ${booking.phone}</p>`,
    `<p><strong>Email:</strong> ${booking.email || "—"}</p>`,
    `<p><strong>Service:</strong> ${booking.service}</p>`,
    `<p><strong>Date:</strong> ${formattedDate}</p>`,
    `<p><strong>Notes:</strong> ${booking.message || "—"}</p>`,
    `<p><strong>ID:</strong> ${appointmentId}</p>`,
    "</div>",
  ].join("");
}

async function sendEmails(
  booking: BookingPayload,
  appointmentId: string
): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const shopEmail = process.env.SHOP_OWNER_EMAIL ?? BUSINESS.email;

  if (!apiKey || !from) {
    console.warn("Resend not configured — skipping email");
    return;
  }

  const resend = new Resend(apiKey);
  const formattedDate = formatDate(booking.date);
  const ref = appointmentId.slice(0, 8).toUpperCase();

  const htmlCustomer = buildCustomerEmail(booking, formattedDate, ref);
  const htmlShop = buildShopEmail(booking, formattedDate, appointmentId);

  const promises: Promise<unknown>[] = [
    resend.emails.send({
      from,
      to: shopEmail,
      subject: `New Booking: ${booking.name} — ${booking.service}`,
      html: htmlShop,
    }),
  ];

  if (booking.email) {
    promises.push(
      resend.emails.send({
        from,
        to: booking.email,
        subject: `Appointment Request — ${BUSINESS.name}`,
        html: htmlCustomer,
      })
    );
  }

  await Promise.all(promises);
}

export async function POST(
  request: NextRequest
): Promise<NextResponse<ApiResponse>> {
  try {
    const body = await request.json();
    const booking = validatePayload(body);

    if (!booking) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Invalid booking data. Name, phone, service, and date are required.",
        },
        { status: 400 }
      );
    }

    const { id } = await insertAppointment(booking);

    await Promise.all([
      sendOwnerSms(booking).catch((e) => console.error("Twilio error:", e)),
      sendEmails(booking, id).catch((e) => console.error("Resend error:", e)),
    ]);

    return NextResponse.json({
      success: true,
      message: "Appointment booked successfully",
      id,
    });
  } catch (error) {
    console.error("Booking API error:", error);
    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Unable to process booking. Please call the shop.",
      },
      { status: 500 }
    );
  }
}
