"use client";

import { UserCheck, HeartHandshake, Globe2, CalendarClock } from "lucide-react";
import { VALUE_PROPS } from "@/data/siteData";
import { Reveal } from "./MotionPrimitives";

const ICON_MAP = {
  "one-to-one": UserCheck,
  "patient-tutors": HeartHandshake,
  "dual-curricula": Globe2,
  "fits-week": CalendarClock,
} as const;

const TINT_CLASS = {
  sky: "glass-sky",
  peach: "glass-peach",
  lavender: "glass-lavender",
  card: "glass-card",
} as const;

const ICON_BG = {
  sky: "bg-white text-[#2563EB] border-[#DBEAFE]",
  peach: "bg-white text-[#EA580C] border-[#FED7AA]",
  lavender: "bg-white text-[#6D1D7C] border-[#E9D5FF]",
  card: "bg-[#F6F1FC] text-[#6D1D7C] border-[#E9D5FF]",
} as const;

export function ValueProps() {
  return (
    <section className="py-16 sm:py-22 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-bold tracking-widest text-[#6D1D7C] uppercase">
            Why EnabledTutors
          </p>
          <h2 className="font-display mt-2 text-3xl leading-tight font-extrabold text-[#1D1128] sm:text-4xl lg:text-[2.75rem]">
            Big classes can leave bright kids behind. We give them a tutor of their own.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4A3B59] sm:text-lg">
            Backed by <strong className="font-semibold text-[#1D1128]">Enabled Multiconcept</strong>, our <strong className="font-semibold text-[#6D1D7C]">LearnENABLED</strong> method pairs dedicated mentors with your child—giving them space to ask questions, master tough topics, and enjoy learning again.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:gap-6">
          {VALUE_PROPS.map((item, index) => {
            const Icon = ICON_MAP[item.id as keyof typeof ICON_MAP];
            return (
              <Reveal key={item.id} delay={index * 0.05}>
                <div
                  className={`${TINT_CLASS[item.tint]} group h-full rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 sm:rounded-3xl sm:p-8`}
                >
                  <div
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-105 ${ICON_BG[item.tint]}`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display mt-5 text-2xl font-bold text-[#1D1128]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-base leading-relaxed text-[#4A3B59]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
