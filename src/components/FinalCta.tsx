"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { getWhatsAppUrl } from "@/data/siteData";
import { Reveal } from "./MotionPrimitives";
import { WhatsAppIcon } from "./WhatsAppIcon";

const CHECKLIST = [
  "A full one-to-one diagnostic lesson, not a sales call",
  "Matched to your child's curriculum (Nigerian, British, or Coding)",
  "Fast WhatsApp and email response within the day",
];

const FIRST_LESSON_STEPS = [
  { label: "01 · Warm welcome", detail: "Your tutor puts your child at ease in the first 5 minutes." },
  { label: "02 · Gentle gap check", detail: "Quick check of current school topics and confidence level." },
  { label: "03 · Live 1-to-1 teaching", detail: "Interactive explanation of a topic they've found tricky." },
  { label: "04 · Clear parent plan", detail: "You get honest feedback and a suggested weekly rhythm." },
];

export function FinalCta() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8">
      <Reveal>
        <div className="glass-dark rounded-3xl px-5 py-7 sm:rounded-[2.25rem] sm:p-10 lg:p-12">
          <div className="grid items-center gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <h2 className="font-display text-[1.85rem] leading-[1.14] font-extrabold text-white sm:text-4xl lg:text-5xl">
                Start with a diagnostic{" "}
                <span className="text-[#F59E0B]">first lesson.</span>
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-purple-100/85 sm:mt-4 sm:text-lg">
                Meet a vetted tutor, see how your child connects with them, and get a clear learning plan tailored to their pace and goals.
              </p>

              <ul className="mt-5 flex flex-col gap-2.5 sm:mt-6 sm:gap-3">
                {CHECKLIST.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm font-medium text-purple-50 sm:gap-3 sm:text-base"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EA580C] text-white">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
                <Link
                  href="/book"
                  className="btn-orange inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 py-3.5 text-sm font-bold text-white sm:w-auto sm:px-7 sm:text-base"
                >
                  Book your first lesson
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <a
                  href={getWhatsAppUrl(
                    "Hello EnabledTutors! I would like to book a first lesson for my child."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-dark-tile inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/15 sm:w-auto"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="glass-dark-tile rounded-2xl p-5 sm:rounded-3xl sm:p-6">
                <p className="text-[11px] font-bold tracking-wider text-[#F59E0B] uppercase sm:text-xs">
                  Inside the 60-minute first lesson
                </p>
                <div className="mt-3.5 flex flex-col gap-3 sm:mt-4 sm:gap-4">
                  {FIRST_LESSON_STEPS.map((step) => (
                    <div key={step.label} className="border-b border-white/10 pb-2.5 last:border-b-0 last:pb-0 sm:pb-3">
                      <p className="text-sm font-bold text-white">{step.label}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-purple-100/80">
                        {step.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
