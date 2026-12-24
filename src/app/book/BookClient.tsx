"use client";

import { FormEvent, Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Mail, Phone } from "lucide-react";
import { SITE_CONTACT, getWhatsAppUrl } from "@/data/siteData";
import { Reveal } from "@/components/MotionPrimitives";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

function BookFormContent() {
  const searchParams = useSearchParams();
  const initialSubject = searchParams.get("subject") || "Mathematics";
  const initialTutor = searchParams.get("tutor") || "";

  const [submitted, setSubmitted] = useState(false);
  const [parentName, setParentName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [curriculum, setCurriculum] = useState("Nigerian + British");
  const [level, setLevel] = useState("JSS / Year 7–9");
  const [subject, setSubject] = useState(initialSubject);
  const [preferredTutor, setPreferredTutor] = useState(initialTutor);
  const [notes, setNotes] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const summaryLines = [
    `Hello EnabledTutors! I'd like to book a first lesson.`,
    `Parent/Guardian: ${parentName || "Not provided"}`,
    phone ? `Phone/WhatsApp: ${phone}` : "",
    email ? `Email: ${email}` : "",
    `Level: ${level}`,
    `Curriculum: ${curriculum}`,
    `Subject/Focus: ${subject}`,
    preferredTutor ? `Preferred Tutor: ${preferredTutor}` : "",
    notes ? `Notes: ${notes}` : "",
  ].filter(Boolean);

  const handoffText = summaryLines.join("\n");
  const mailtoUrl = `mailto:${SITE_CONTACT.email}?subject=${encodeURIComponent(
    `First Lesson Request - ${subject}`
  )}&body=${encodeURIComponent(handoffText)}`;

  if (submitted) {
    return (
      <div className="glass-card rounded-3xl p-8 text-center sm:p-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#ECFDF5] text-[#15803D]">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h2 className="font-display mt-4 text-3xl font-extrabold text-[#1D1128]">
          Your first lesson request is ready!
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#4A3B59] sm:text-base">
          Choose WhatsApp for same-day matching, or send the pre-filled email directly to our coordinator.
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a
            href={getWhatsAppUrl(handoffText)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-purple inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold text-white"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Send on WhatsApp now
          </a>
          <a
            href={mailtoUrl}
            className="glass-card inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-[#1D1128] hover:bg-[#F6F1FC]"
          >
            <Mail className="h-4 w-4 text-[#EA580C]" />
            Send via email
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="glass-lavender cursor-pointer rounded-full px-6 py-3.5 text-sm font-bold text-[#6D1D7C]"
          >
            Edit details
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="glass-card space-y-5 rounded-3xl p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="book-parent-name" className="mb-1.5 block text-xs font-bold text-[#2E1D3F]">
            Parent / Guardian Name
          </label>
          <input
            id="book-parent-name"
            required
            type="text"
            value={parentName}
            onChange={(e) => setParentName(e.target.value)}
            placeholder="e.g. Mrs. Adebayo"
            className="w-full rounded-xl border border-[#DFD5EB] bg-white px-4 py-3 text-sm text-[#1D1128] outline-none focus:border-[#6D1D7C] focus:ring-2 focus:ring-purple-100"
          />
        </div>
        <div>
          <label htmlFor="book-phone" className="mb-1.5 block text-xs font-bold text-[#2E1D3F]">
            WhatsApp / Phone
          </label>
          <input
            id="book-phone"
            required
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+234 800 000 0000"
            className="w-full rounded-xl border border-[#DFD5EB] bg-white px-4 py-3 text-sm text-[#1D1128] outline-none focus:border-[#6D1D7C] focus:ring-2 focus:ring-purple-100"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="book-email" className="mb-1.5 block text-xs font-bold text-[#2E1D3F]">
            Email Address
          </label>
          <input
            id="book-email"
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="parent@example.com"
            className="w-full rounded-xl border border-[#DFD5EB] bg-white px-4 py-3 text-sm text-[#1D1128] outline-none focus:border-[#6D1D7C] focus:ring-2 focus:ring-purple-100"
          />
        </div>
        <div>
          <label htmlFor="book-curriculum" className="mb-1.5 block text-xs font-bold text-[#2E1D3F]">
            Curriculum Track
          </label>
          <select
            id="book-curriculum"
            value={curriculum}
            onChange={(e) => setCurriculum(e.target.value)}
            className="w-full rounded-xl border border-[#DFD5EB] bg-white px-4 py-3 text-sm text-[#1D1128] outline-none focus:border-[#6D1D7C] focus:ring-2 focus:ring-purple-100"
          >
            <option>Nigerian (NERDC / WAEC / JAMB)</option>
            <option>British (Primary / IGCSE / A-Level)</option>
            <option>Nigerian + British</option>
            <option>Coding &amp; Tech Skills</option>
          </select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="book-level" className="mb-1.5 block text-xs font-bold text-[#2E1D3F]">
            Class / Year Group
          </label>
          <select
            id="book-level"
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="w-full rounded-xl border border-[#DFD5EB] bg-white px-4 py-3 text-sm text-[#1D1128] outline-none focus:border-[#6D1D7C] focus:ring-2 focus:ring-purple-100"
          >
            <option>Primary (Pry 1–6 / Year 1–6)</option>
            <option>JSS / Year 7–9</option>
            <option>SSS / GCSE / IGCSE (Year 10–11)</option>
            <option>JAMB / A-Level / Sixth Form</option>
          </select>
        </div>
        <div>
          <label htmlFor="book-subject" className="mb-1.5 block text-xs font-bold text-[#2E1D3F]">
            Subject / Focus
          </label>
          <input
            id="book-subject"
            required
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="e.g. Mathematics, English, Python"
            className="w-full rounded-xl border border-[#DFD5EB] bg-white px-4 py-3 text-sm text-[#1D1128] outline-none focus:border-[#6D1D7C] focus:ring-2 focus:ring-purple-100"
          />
        </div>
      </div>

      <div>
        <label htmlFor="book-tutor" className="mb-1.5 block text-xs font-bold text-[#2E1D3F]">
          Preferred Tutor (optional)
        </label>
        <input
          id="book-tutor"
          type="text"
          value={preferredTutor}
          onChange={(e) => setPreferredTutor(e.target.value)}
          placeholder="Leave blank and we'll match the best tutor for you"
          className="w-full rounded-xl border border-[#DFD5EB] bg-white px-4 py-3 text-sm text-[#1D1128] outline-none focus:border-[#6D1D7C] focus:ring-2 focus:ring-purple-100"
        />
      </div>

      <div>
        <label htmlFor="book-notes" className="mb-1.5 block text-xs font-bold text-[#2E1D3F]">
          Learning Goals &amp; Preferred Days
        </label>
        <textarea
          id="book-notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="e.g. Preparing for Common Entrance / prefers Tuesday & Thursday evenings"
          className="w-full rounded-xl border border-[#DFD5EB] bg-white px-4 py-2.5 text-sm text-[#1D1128] outline-none focus:border-[#6D1D7C] focus:ring-2 focus:ring-purple-100"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <button
          type="submit"
          className="btn-purple cursor-pointer rounded-full px-7 py-3.5 text-sm font-bold text-white"
        >
          Request First Lesson
        </button>
        <a
          href={getWhatsAppUrl(handoffText)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-bold text-[#6D1D7C] hover:text-[#EA580C]"
        >
          <WhatsAppIcon className="h-4 w-4" />
          Or chat directly on WhatsApp
        </a>
      </div>
    </form>
  );
}

export function BookClient() {
  return (
    <div className="bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Unique Hero: Dark Plum Concierge Card */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="glass-dark rounded-3xl p-6 text-white sm:rounded-[2rem] sm:p-8">
                <p className="text-[11px] font-bold tracking-widest text-[#F59E0B] uppercase sm:text-xs">
                  First Diagnostic Lesson
                </p>
                <h1 className="font-display mt-2 text-3xl leading-[1.12] font-extrabold text-white sm:text-4xl">
                  Book your child&apos;s first 1-to-1 lesson
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-purple-100/85 sm:text-base">
                  Share a few details and our coordinator will pair your child with a vetted tutor for a 60-minute diagnostic lesson tailored to their goals.
                </p>

                <div className="mt-6 space-y-3 border-t border-white/10 pt-5 text-xs sm:text-sm">
                  <div className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#EA580C] text-[11px] font-extrabold text-white">
                      01
                    </span>
                    <span className="text-purple-100/90">
                      Submit your child&apos;s class, curriculum, and preferred days
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white/15 text-[11px] font-extrabold text-white">
                      02
                    </span>
                    <span className="text-purple-100/90">
                      Our coordinator matches the right tutor same-day
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white/15 text-[11px] font-extrabold text-white">
                      03
                    </span>
                    <span className="text-purple-100/90">
                      Attend your 60-minute live diagnostic session online
                    </span>
                  </div>
                </div>

                <div className="glass-dark-tile mt-6 space-y-3.5 rounded-2xl p-5">
                  <h2 className="font-display text-base font-bold text-white">
                    Prefer to talk directly?
                  </h2>
                  <a
                    href={getWhatsAppUrl("Hello EnabledTutors! I'd like to book a first lesson.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm font-semibold text-purple-50 hover:text-[#F59E0B]"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>{SITE_CONTACT.phonePrimary} (WhatsApp)</span>
                  </a>
                  <a
                    href={`tel:${SITE_CONTACT.phoneSecondary.replace(/\s+/g, "")}`}
                    className="flex items-center gap-3 text-sm font-semibold text-purple-50 hover:text-[#F59E0B]"
                  >
                    <Phone className="h-4 w-4 text-purple-200" />
                    <span>{SITE_CONTACT.phoneSecondary}</span>
                  </a>
                  <a
                    href={`mailto:${SITE_CONTACT.email}`}
                    className="flex items-center gap-3 text-sm font-semibold text-purple-50 hover:text-[#F59E0B]"
                  >
                    <Mail className="h-4 w-4 text-[#F59E0B]" />
                    <span className="break-all">{SITE_CONTACT.email}</span>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="glass-card rounded-3xl p-8 text-sm text-[#4A3B59]">
                  Loading booking form...
                </div>
              }
            >
              <BookFormContent />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}
