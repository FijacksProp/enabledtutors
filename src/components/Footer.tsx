import Image from "next/image";
import Link from "next/link";
import { Mail, Phone, ExternalLink } from "lucide-react";
import { SITE_CONTACT, getWhatsAppUrl } from "@/data/siteData";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#1B0E28] text-purple-100/85">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 rounded-2xl bg-white px-3.5 py-2 shadow-sm"
            >
              <Image
                src="/images/enabled-wordmark.png"
                alt="Enabled"
                width={102}
                height={34}
                unoptimized
                className="h-[34px] w-[102px] shrink-0 object-contain"
              />
              <span className="text-[11px] font-extrabold tracking-widest text-[#6D1D7C] uppercase">
                Tutors
              </span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-purple-200/80">
              Personalized 1-to-1 online tutoring across Nigerian, British, and Coding curricula. A learning arm of{" "}
              <a
                href={SITE_CONTACT.parentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#F59E0B] underline decoration-[#F59E0B]/50 underline-offset-4 hover:text-amber-200"
              >
                {SITE_CONTACT.parentCompany}
                <ExternalLink className="h-3 w-3" />
              </a>
              .
            </p>
          </div>

          {/* Learn */}
          <div className="md:col-span-2">
            <h3 className="font-display text-sm font-bold tracking-wider text-white uppercase">
              Learn
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm">
              <li>
                <Link href="/subjects" className="transition-colors hover:text-white">
                  Subjects &amp; Exams
                </Link>
              </li>
              <li>
                <Link href="/tutors" className="transition-colors hover:text-white">
                  Our Tutors
                </Link>
              </li>
              <li>
                <Link href="/faq" className="transition-colors hover:text-white">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/book" className="transition-colors hover:text-white">
                  Book First Lesson
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="md:col-span-2">
            <h3 className="font-display text-sm font-bold tracking-wider text-white uppercase">
              Company
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm">
              <li>
                <Link href="/about" className="transition-colors hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/become-a-tutor" className="transition-colors hover:text-white">
                  Become a Tutor
                </Link>
              </li>
              <li>
                <a
                  href={SITE_CONTACT.parentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  Enabled Multiconcept
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-bold tracking-wider text-white uppercase">
              Contact
            </h3>
            <ul className="mt-4 flex flex-col gap-3 text-sm">
              <li>
                <a
                  href={getWhatsAppUrl("Hello EnabledTutors!")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>{SITE_CONTACT.phonePrimary}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${SITE_CONTACT.phoneSecondary.replace(/\s+/g, "")}`}
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-purple-300" />
                  <span>{SITE_CONTACT.phoneSecondary}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONTACT.email}`}
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#EA580C]" />
                  <span className="break-all">{SITE_CONTACT.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-purple-200/65 sm:flex-row sm:items-center">
          <p>
            &copy; 2026 EnabledTutors · {SITE_CONTACT.parentCompany}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/privacy" className="transition-colors hover:text-white">
              Privacy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
