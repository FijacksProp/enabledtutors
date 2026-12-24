import type { Metadata } from "next";
import { SITE_CONTACT } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Terms & Conditions",
};

export default function TermsPage() {
  return (
    <div className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-bold tracking-widest text-[#EA580C] uppercase">
          Legal
        </p>
        <h1 className="font-display mt-2 text-4xl font-extrabold text-[#1D1128]">
          Terms &amp; Conditions
        </h1>
        <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#4A3B59] sm:text-base">
          <p>
            EnabledTutors provides personalized 1-to-1 online tutoring services under {SITE_CONTACT.parentCompany}.
          </p>
          <p>
            Every new family is eligible for one complimentary 60-minute diagnostic trial lesson before selecting a recurring plan. Ongoing lesson schedules may be rescheduled with at least 12 hours&apos; notice.
          </p>
          <p>
            For questions about plans, safeguarding, or scheduling, email{" "}
            <a
              href={`mailto:${SITE_CONTACT.email}`}
              className="font-semibold text-[#6D1D7C] underline"
            >
              {SITE_CONTACT.email}
            </a>{" "}
            or reach us on {SITE_CONTACT.phonePrimary}.
          </p>
        </div>
      </div>
    </div>
  );
}
