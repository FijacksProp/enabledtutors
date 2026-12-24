"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { HERO_OUTCOMES } from "@/data/siteData";

export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_OUTCOMES.length);
    }, 4800);
    return () => clearInterval(timer);
  }, []);

  const activeOutcome = HERO_OUTCOMES[activeIndex];

  return (
    <section className="bg-white pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Copy */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <p className="text-xs font-bold tracking-wider text-[#EA580C] uppercase sm:text-sm">
            1-to-1 Online Tutoring · Nigerian, British &amp; Coding
          </p>

          <h1 className="font-display mt-3 text-4xl leading-[1.12] font-extrabold text-[#1D1128] sm:text-5xl lg:text-[3.5rem]">
            Your child isn&apos;t behind. They just need someone who teaches{" "}
            <span className="relative mx-1 inline-block px-2.5 py-0.5 align-baseline text-[#6D1D7C]">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 h-3.5 w-3.5 border-t-[3px] border-l-[3px] border-[#EA580C] sm:h-4 sm:w-4"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-0 bottom-0 h-3.5 w-3.5 border-r-[3px] border-b-[3px] border-[#EA580C] sm:h-4 sm:w-4"
              />
              <span className="their-way-glitch" data-text="their way.">
                their way.
              </span>
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#4A3B59] sm:text-lg">
            Friendly, vetted tutors from <strong className="font-semibold text-[#1D1128]">Enabled Multiconcept</strong> who learn how your child thinks, then teach to it. One student, one tutor, every lesson—from Primary through WAEC, IGCSE &amp; Coding.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
            <Link
              href="/book"
              className="btn-purple inline-flex w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-full px-7 py-3.5 text-base font-bold text-white sm:w-auto"
            >
              Book your first lesson
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/tutors"
              className="glass-card inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 py-3.5 text-base font-bold text-[#6D1D7C] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F6F1FC] sm:w-auto"
            >
              Meet our tutors
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1" aria-label="4.9 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B]"
                />
              ))}
            </div>
            <p className="text-sm font-medium text-[#4A3B59]">
              <strong className="font-bold text-[#1D1128]">4.9/5</strong> from parents across Nigeria, the UK &amp; diaspora
            </p>
          </div>
        </motion.div>

        {/* Right Visual + Clean Interactive Outcome Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-6"
        >
          <div className="glass-card relative mx-auto max-w-[490px] overflow-hidden rounded-[2rem]">
            <div className="relative aspect-4/5 w-full overflow-hidden">
              <Image
                src="/images/hero-student.jpg"
                alt="Student smiling while writing notes during an online tutoring session"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 490px"
                className="object-cover object-center"
              />

              {/* Floating Frosted-Glass Outcome Switcher Card */}
              <div
                aria-live="polite"
                className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/85 bg-white/80 p-4 shadow-[0_14px_34px_-12px_rgba(29,17,40,0.28)] backdrop-blur-lg sm:inset-x-4 sm:bottom-4 sm:p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold tracking-wider text-[#EA580C] uppercase">
                    {activeOutcome.track}
                  </span>

                  <div
                    className="flex items-center gap-1.5"
                    role="tablist"
                    aria-label="Student progress stories"
                  >
                    {HERO_OUTCOMES.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={idx === activeIndex}
                        aria-label={`Show student outcome ${idx + 1}`}
                        onClick={() => setActiveIndex(idx)}
                        className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                          idx === activeIndex
                            ? "w-6 bg-[#6D1D7C]"
                            : "w-2 bg-[#D8CBE8] hover:bg-[#B79FD6]"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeOutcome.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-2"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-xs font-semibold tracking-wider text-[#5B4B6B] uppercase">
                        {activeOutcome.subject}
                      </p>
                      <p className="text-sm font-bold">
                        <span className="text-[#786889] line-through decoration-[#EA580C]/70">
                          {activeOutcome.before}
                        </span>{" "}
                        <span className="text-[#6D1D7C]">→ {activeOutcome.after}</span>
                      </p>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-[#1D1128]">
                      {activeOutcome.student}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
