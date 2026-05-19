import { createClient, SupabaseClient } from "@supabase/supabase-js";
import type { BookingRecord } from "./types";

let supabaseAdmin: SupabaseClient | null = null;

export function getSupabaseAdmin(): SupabaseClient {
  if (supabaseAdmin) return supabaseAdmin;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    throw new Error("Missing Supabase environment variables");
  }

  supabaseAdmin = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  return supabaseAdmin;
}

export async function insertAppointment(
  booking: BookingRecord
): Promise<{ id: string }> {
  const supabase = getSupabaseAdmin();

  const { data, error } = await supabase
    .from("appointments")
    .insert({
      name: booking.name,
      phone: booking.phone,
      service: booking.service,
      appointment_date: booking.date,
      email: booking.email ?? null,
      message: booking.message ?? null,
    })
    .select("id")
    .single();

  if (error) {
    throw new Error(`Supabase insert failed: ${error.message}`);
  }

  return { id: data.id as string };
}
