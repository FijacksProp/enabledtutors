"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2, Mail } from "lucide-react";
import { SITE_CONTACT, getWhatsAppUrl } from "@/data/siteData";
import { Reveal } from "@/components/MotionPrimitives";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

const PERKS = [
  "Flexible online hours built around your teaching schedule",
  "Teach across Nigerian, British, Exam Mastery, or Coding tracks",
  "Dedicated coordinator support—focus on teaching, not chasing admin",
];

export function BecomeATutorClient() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [subjects, setSubjects] = useState("");
  const [curriculum, setCurriculum] = useState("Nigerian & British");
  const [bio, setBio] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const summaryLines = [
    `Hello EnabledTutors! I'd like to apply to join the EnabledTutors network.`,
    `Full Name: ${name || "Not provided"}`,
    phone ? `Phone/WhatsApp: ${phone}` : "",
    email ? `Email: ${email}` : "",
    `Curriculum: ${curriculum}`,
    `Subjects & Levels: ${subjects || "Not provided"}`,
    bio ? `Experience: ${bio}` : "",
  ].filter(Boolean);

  const handoffText = summaryLines.join("\n");
  const mailtoUrl = `mailto:${SITE_CONTACT.email}?subject=${encodeURIComponent(
    `Tutor Application - ${name || "New Applicant"}`
  )}&body=${encodeURIComponent(handoffText)}`;

  return (
    <div className="bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Unique Hero: Accent-Rule Editorial Header with Perk Cards */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="border-l-4 border-[#EA580C] pl-5">
                <p className="text-[11px] font-bold tracking-widest text-[#EA580C] uppercase sm:text-xs">
                  Careers &amp; Mentorship
                </p>
                <h1 className="font-display mt-2 text-3xl leading-[1.12] font-extrabold text-[#1D1128] sm:text-5xl">
                  Teach with EnabledTutors
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-[#4A3B59] sm:mt-4 sm:text-base">
                  We welcome patient, subject-confident educators who love helping primary and high school learners thrive 1-to-1.
                </p>
              </div>

              <div className="mt-7 space-y-3">
                {PERKS.map((perk) => (
                  <div
                    key={perk}
                    className="glass-sky flex items-start gap-3 rounded-2xl p-4 text-sm font-medium text-[#2E1D3F]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                    <span>{perk}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <div className="glass-card rounded-3xl p-8 text-center sm:p-10">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#ECFDF5] text-[#15803D]">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h2 className="font-display mt-4 text-3xl font-extrabold text-[#1D1128]">
                  Application details ready!
                </h2>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#4A3B59]">
                  Send your tutor profile directly to our hiring desk on WhatsApp, or email your profile and CV to{" "}
                  <a
                    href={`mailto:${SITE_CONTACT.email}`}
                    className="font-semibold text-[#6D1D7C] underline"
                  >
                    {SITE_CONTACT.email}
                  </a>
                  .
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <a
                    href={getWhatsAppUrl(handoffText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-purple inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    Send on WhatsApp
                  </a>
                  <a
                    href={mailtoUrl}
                    className="glass-card inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#1D1128] hover:bg-[#F6F1FC]"
                  >
                    <Mail className="h-4 w-4 text-[#EA580C]" />
                    Send via email
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="glass-lavender cursor-pointer rounded-full px-6 py-3 text-sm font-bold text-[#6D1D7C]"
                  >
                    Edit application
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="glass-card space-y-5 rounded-3xl p-5 sm:p-8"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="tutor-name" className="mb-1.5 block text-xs font-bold text-[#2E1D3F]">
                      Full Name
                    </label>
                    <input
                      id="tutor-name"
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full rounded-xl border border-[#DFD5EB] bg-white px-4 py-3 text-sm text-[#1D1128] outline-none focus:border-[#6D1D7C] focus:ring-2 focus:ring-purple-100"
                    />
                  </div>
                  <div>
                    <label htmlFor="tutor-phone" className="mb-1.5 block text-xs font-bold text-[#2E1D3F]">
                      WhatsApp / Phone
                    </label>
                    <input
                      id="tutor-phone"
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
                    <label htmlFor="tutor-email" className="mb-1.5 block text-xs font-bold text-[#2E1D3F]">
                      Email Address
                    </label>
                    <input
                      id="tutor-email"
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="tutor@example.com"
                      className="w-full rounded-xl border border-[#DFD5EB] bg-white px-4 py-3 text-sm text-[#1D1128] outline-none focus:border-[#6D1D7C] focus:ring-2 focus:ring-purple-100"
                    />
                  </div>
                  <div>
                    <label htmlFor="tutor-curriculum" className="mb-1.5 block text-xs font-bold text-[#2E1D3F]">
                      Primary Curriculum Experience
                    </label>
                    <select
                      id="tutor-curriculum"
                      value={curriculum}
                      onChange={(e) => setCurriculum(e.target.value)}
                      className="w-full rounded-xl border border-[#DFD5EB] bg-white px-4 py-3 text-sm text-[#1D1128] outline-none focus:border-[#6D1D7C] focus:ring-2 focus:ring-purple-100"
                    >
                      <option>Nigerian Curriculum</option>
                      <option>British Curriculum</option>
                      <option>Nigerian &amp; British</option>
                      <option>Coding &amp; Tech</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="tutor-subjects" className="mb-1.5 block text-xs font-bold text-[#2E1D3F]">
                    Subjects &amp; Levels You Teach
                  </label>
                  <input
                    id="tutor-subjects"
                    required
                    type="text"
                    value={subjects}
                    onChange={(e) => setSubjects(e.target.value)}
                    placeholder="e.g. WAEC & IGCSE Maths, Python, Primary English"
                    className="w-full rounded-xl border border-[#DFD5EB] bg-white px-4 py-3 text-sm text-[#1D1128] outline-none focus:border-[#6D1D7C] focus:ring-2 focus:ring-purple-100"
                  />
                </div>

                <div>
                  <label htmlFor="tutor-bio" className="mb-1.5 block text-xs font-bold text-[#2E1D3F]">
                    Qualifications &amp; Teaching Experience
                  </label>
                  <textarea
                    id="tutor-bio"
                    required
                    rows={4}
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    placeholder="Tell us about your degree, teaching experience, and approach to 1-to-1 instruction..."
                    className="w-full rounded-xl border border-[#DFD5EB] bg-white px-4 py-2.5 text-sm text-[#1D1128] outline-none focus:border-[#6D1D7C] focus:ring-2 focus:ring-purple-100"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="btn-purple cursor-pointer rounded-full px-7 py-3.5 text-sm font-bold text-white"
                  >
                    Submit Tutor Application
                  </button>
                  <a
                    href={getWhatsAppUrl(handoffText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#6D1D7C] hover:text-[#EA580C]"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    Message team on WhatsApp
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
