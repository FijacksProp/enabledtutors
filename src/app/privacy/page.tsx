import type { Metadata } from "next";
import { SITE_CONTACT } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <div className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-bold tracking-widest text-[#EA580C] uppercase">
          Legal
        </p>
        <h1 className="font-display mt-2 text-4xl font-extrabold text-[#1D1128]">
          Privacy Policy
        </h1>
        <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#4A3B59] sm:text-base">
          <p>
            EnabledTutors, operated by {SITE_CONTACT.parentCompany}, respects the privacy of parents, guardians, students, and educators.
          </p>
          <p>
            Information submitted through our booking or tutor application forms (such as contact names, phone numbers, email addresses, and learning goals) is used solely to match students with suitable tutors, schedule lessons, and communicate progress updates.
          </p>
          <p>
            We never sell or rent family or student contact information to third parties. To update or remove your details, contact{" "}
            <a
              href={`mailto:${SITE_CONTACT.email}`}
              className="font-semibold text-[#6D1D7C] underline"
            >
              {SITE_CONTACT.email}
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
