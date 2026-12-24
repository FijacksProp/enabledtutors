"use client";

import { useState } from "react";
import { Quote } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { TESTIMONIALS } from "@/data/siteData";
import { Reveal } from "./MotionPrimitives";

export function Testimonials() {
  const [selectedId, setSelectedId] = useState(TESTIMONIALS[0].id);
  const active =
    TESTIMONIALS.find((item) => item.id === selectedId) ?? TESTIMONIALS[0];

  return (
    <section className="py-16 sm:py-22 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-bold tracking-widest text-[#6D1D7C] uppercase">
            Parent Stories
          </p>
          <h2 className="font-display mt-2 text-3xl leading-tight font-extrabold text-[#1D1128] sm:text-4xl">
            What parents tell us
          </h2>
          <p className="mt-3 text-base text-[#4A3B59] sm:text-lg">
            Real feedback from families learning with EnabledTutors across Nigeria, the UK, and abroad.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Featured Quote Card */}
          <div className="lg:col-span-6">
            <div className="glass-lavender flex h-full min-h-[220px] flex-col justify-between rounded-3xl p-5 sm:min-h-[300px] sm:rounded-[2rem] sm:p-9">
              <div>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EA580C] text-white">
                  <Quote className="h-5 w-5" />
                </span>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="mt-6 text-lg leading-relaxed font-medium text-[#1D1128] sm:text-xl">
                      &ldquo;{active.quote}&rdquo;
                    </p>
                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <span className="rounded-lg bg-white px-3 py-1 text-xs font-bold text-[#EA580C]">
                        {active.badge}
                      </span>
                      <span className="text-sm font-bold text-[#6D1D7C]">
                        {active.author}
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Selectable Quote List */}
          <div className="flex flex-col gap-3 lg:col-span-6">
            {TESTIMONIALS.map((item) => {
              const isSelected = item.id === active.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedId(item.id)}
                  className={`flex cursor-pointer items-center justify-between gap-3 rounded-2xl px-4 py-3.5 text-left transition-all duration-200 sm:gap-4 sm:px-5 sm:py-4 ${
                    isSelected
                      ? "glass-card border-[#6D1D7C] bg-white ring-1 ring-[#6D1D7C]/30"
                      : "glass-card opacity-75 hover:opacity-100"
                  }`}
                >
                  <span className="font-display text-sm font-bold text-[#1D1128] sm:text-lg">
                    {item.headline}
                  </span>
                  <span
                    className={`shrink-0 whitespace-nowrap text-xs font-bold ${
                      isSelected ? "text-[#6D1D7C]" : "text-[#786889]"
                    }`}
                  >
                    {item.tag}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
