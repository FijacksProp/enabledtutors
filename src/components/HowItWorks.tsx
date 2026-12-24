"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Calendar, CheckCircle2, Video } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { HOW_IT_WORKS_STEPS } from "@/data/siteData";
import { Reveal } from "./MotionPrimitives";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % HOW_IT_WORKS_STEPS.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [paused]);

  const handleSelect = (idx: number) => {
    setPaused(true);
    setActiveStep(idx);
  };

  return (
    <section className="py-16 sm:py-22 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-bold tracking-widest text-[#6D1D7C] uppercase">
            How It Works
          </p>
          <h2 className="font-display mt-2 text-3xl leading-tight font-extrabold text-[#1D1128] sm:text-4xl lg:text-[2.75rem]">
            From your first message to their first &ldquo;oh, I get it!&rdquo;
          </h2>
        </Reveal>

        <div className="mt-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Step List */}
          <div
            role="tablist"
            aria-label="Getting started steps"
            className="flex flex-col gap-3 lg:col-span-6"
          >
            {HOW_IT_WORKS_STEPS.map((step, idx) => {
              const isActive = idx === activeStep;
              return (
                <button
                  key={step.number}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelect(idx)}
                  className={`cursor-pointer rounded-2xl p-5 text-left transition-all duration-200 ${
                    isActive
                      ? "glass-lavender border-[#6D1D7C]/30"
                      : "glass-card opacity-80 hover:opacity-100"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold transition-colors ${
                        isActive
                          ? "bg-[#6D1D7C] text-white"
                          : "bg-[#F6F1FC] text-[#6D1D7C]"
                      }`}
                    >
                      {step.number}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#1D1128] sm:text-xl">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#4A3B59]">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Dynamic Preview Stage */}
          <div className="lg:col-span-6">
            <div className="glass-lavender min-h-[300px] rounded-3xl p-5 sm:min-h-[360px] sm:rounded-[2rem] sm:p-8">
              <AnimatePresence mode="wait">
                {activeStep === 0 && (
                  <motion.div
                    key="step-0"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="flex h-full flex-col justify-between gap-4"
                  >
                    <div className="flex items-center gap-3 border-b border-[#6D1D7C]/12 pb-3.5">
                      <WhatsAppIcon className="h-9 w-9" />
                      <div>
                        <p className="text-sm font-bold text-[#1D1128]">
                          EnabledTutors Desk
                        </p>
                        <p className="text-xs font-medium text-[#15803D]">
                          Replies within the day · WhatsApp &amp; Booking Form
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col gap-3 py-2">
                      <div className="glass-card ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-white px-4 py-3 text-sm text-[#1D1128]">
                        Hello! My son is in JSS3 (British/Nigerian blend) and needs help with Algebra and Python coding.
                      </div>
                      <div className="max-w-[85%] rounded-2xl rounded-bl-sm bg-[#6D1D7C] px-4 py-3 text-sm text-white">
                        Welcome! We&apos;d love to help. Would weekday evenings around 5pm work for a 1-to-1 diagnostic session?
                      </div>
                    </div>

                    <div className="rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-[#5B4B6B]">
                      Step 1 of 4 · Share class, curriculum &amp; preferred time
                    </div>
                  </motion.div>
                )}

                {activeStep === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="flex h-full flex-col justify-between gap-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold tracking-wider text-[#6D1D7C] uppercase">
                        Your Tutor Match
                      </span>
                      <span className="text-xs font-semibold text-[#EA580C]">
                        98% curriculum fit
                      </span>
                    </div>

                    <div className="rounded-2xl bg-white p-5 shadow-xs">
                      <div className="flex items-center gap-4">
                        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full">
                          <Image
                            src="/images/tutor-male.jpg"
                            alt="Daniel Adeyemi"
                            fill
                            sizes="56px"
                            unoptimized
                            className="scale-[1.28] object-cover"
                          />
                        </div>
                        <div>
                          <h4 className="font-display text-xl font-bold text-[#1D1128]">
                            Daniel Adeyemi
                          </h4>
                          <p className="text-xs font-semibold text-[#6D1D7C]">
                            Maths, Further Maths &amp; Exam Mastery
                          </p>
                        </div>
                      </div>

                      <p className="mt-4 text-xs font-semibold text-[#4A3B59]">
                        Nigerian &amp; IGCSE Maths · Weekday evenings · Patient step-by-step style
                      </p>
                    </div>

                    <div className="rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-[#5B4B6B]">
                      Step 2 of 4 · Handpicked for subject, syllabus &amp; pace
                    </div>
                  </motion.div>
                )}

                {activeStep === 2 && (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="flex h-full flex-col justify-between gap-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold tracking-wider text-[#EA580C] uppercase">
                        First Diagnostic Lesson
                      </span>
                      <span className="text-xs font-semibold text-[#5B4B6B]">
                        60 mins · 1-to-1 online
                      </span>
                    </div>

                    <div className="rounded-2xl bg-white p-5 shadow-xs">
                      <div className="flex items-center gap-3.5">
                        <div className="flex h-14 w-14 flex-col items-center justify-center rounded-2xl bg-[#6D1D7C] text-white">
                          <span className="text-[10px] font-bold uppercase">THU</span>
                          <span className="font-display text-xl leading-none font-extrabold">
                            14
                          </span>
                        </div>
                        <div>
                          <p className="font-display text-lg font-bold text-[#1D1128]">
                            JSS3 / Year 9 Maths Session
                          </p>
                          <p className="text-xs font-medium text-[#5B4B6B]">
                            5:00 PM · 60 mins online · with Daniel
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 flex items-center justify-between rounded-xl bg-[#F6F1FC] px-3.5 py-2.5 text-xs font-semibold text-[#6D1D7C]">
                        <span className="flex items-center gap-2">
                          <Video className="h-4 w-4 text-[#6D1D7C]" />
                          Interactive whiteboard link sent on WhatsApp
                        </span>
                        <Calendar className="h-4 w-4 text-[#EA580C]" />
                      </div>
                    </div>

                    <div className="rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-[#5B4B6B]">
                      Step 3 of 4 · Full diagnostic lesson before you decide
                    </div>
                  </motion.div>
                )}

                {activeStep === 3 && (
                  <motion.div
                    key="step-3"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="flex h-full flex-col justify-between gap-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold tracking-wider text-[#6D1D7C] uppercase">
                        LearnENABLED Progress
                      </span>
                      <span className="text-xs font-bold text-[#15803D]">
                        Week 6 of 8
                      </span>
                    </div>

                    <div className="rounded-2xl bg-white p-5 shadow-xs">
                      <p className="text-sm font-bold text-[#1D1128]">
                        Same tutor, steady weekly momentum
                      </p>
                      <div className="mt-4 grid grid-cols-4 gap-1.5 sm:grid-cols-8">
                        {["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8"].map(
                          (week, i) => (
                            <div
                              key={week}
                              className={`flex h-10 items-center justify-center rounded-lg text-[11px] font-bold ${
                                i < 6
                                  ? "bg-[#6D1D7C] text-white"
                                  : "border border-[#E9E2F2] bg-white text-[#786889]"
                              }`}
                            >
                              {week}
                            </div>
                          )
                        )}
                      </div>
                      <div className="mt-4 flex items-start gap-2 text-xs leading-relaxed font-medium text-[#4A3B59]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" />
                        <span>
                          Quadratic equations clicked this week! Homework accuracy jumped from 55% to 88%.
                        </span>
                      </div>
                    </div>

                    <div className="rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-[#5B4B6B]">
                      Step 4 of 4 · Regular parent updates &amp; exam readiness
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
