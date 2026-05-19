import BrandLogo from "@/components/BrandLogo";
import { BUSINESS } from "@/lib/constants";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-metallic-400/10 bg-charcoal-950 pb-28 md:pb-12"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Link href="#" className="inline-block" aria-label={`${BUSINESS.name} — home`}>
              <BrandLogo size="lg" />
            </Link>
            <h2 className="sr-only">{BUSINESS.name}</h2>
            <p className="mt-4 font-sans text-sm leading-relaxed tracking-normal text-metallic-400">
              Irving&apos;s premier transmission repair and full-service auto shop.
              Honest diagnostics, fair pricing, same-week turnaround.
            </p>
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-safety-orange">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 font-sans text-sm tracking-normal text-metallic-300">
              <li>
                <a
                  href={BUSINESS.phoneHref}
                  className="flex items-center gap-2 transition hover:text-safety-orange"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden />
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0" aria-hidden />
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="transition hover:text-electric-blue"
                >
                  {BUSINESS.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                <address className="not-italic">
                  {BUSINESS.address.full}
                  <br />
                  <a
                    href={BUSINESS.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-electric-blue hover:underline"
                  >
                    Get Directions →
                  </a>
                </address>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-safety-orange">
              Hours
            </h3>
            <ul className="mt-4 space-y-2 font-sans text-sm tracking-normal text-metallic-300">
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-metallic-400" aria-hidden />
                {BUSINESS.hoursDisplay.weekdays}
              </li>
              <li className="pl-6">{BUSINESS.hoursDisplay.saturday}</li>
              <li className="pl-6">{BUSINESS.hoursDisplay.sunday}</li>
            </ul>
            <p className="mt-4 text-xs text-metallic-500">
              Serving Irving, Las Colinas, Plymouth Park, Dallas, Grand Prairie,
              Euless, Bedford, Arlington &amp; DFW.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-metallic-400/10 pt-8 text-center text-xs text-metallic-500 sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
          </p>
          <p>
            Transmission repair near me · Brake service Irving TX · Auto repair
            Belt Line Rd
          </p>
        </div>
      </div>
    </footer>
  );
}
