"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { SUBJECT_TRACKS } from "@/data/siteData";
import { Reveal } from "./MotionPrimitives";

export function SubjectsExplorer() {
  const [selectedId, setSelectedId] = useState(SUBJECT_TRACKS[0].id);
  const activeTrack =
    SUBJECT_TRACKS.find((track) => track.id === selectedId) ?? SUBJECT_TRACKS[0];

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <Reveal>
        <div className="glass-purple overflow-hidden rounded-3xl p-5 sm:rounded-[2.25rem] sm:p-10 lg:p-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="min-w-0 max-w-2xl">
              <p className="text-[11px] font-bold tracking-widest text-[#F59E0B] uppercase sm:text-xs">
                Nigerian · British · Coding
              </p>
              <h2 className="font-display mt-2 text-[1.75rem] leading-[1.15] font-extrabold text-white sm:text-4xl lg:text-[2.65rem]">
                Where does your child need a little help?
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-purple-100/90 sm:mt-3 sm:text-lg">
                Choose a subject to explore what we cover. Not sure where the gap is? Book a diagnostic session and we&apos;ll assess it together.
              </p>
            </div>

            <Link
              href="/subjects"
              className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-white/20 sm:px-5 sm:py-2.5 sm:text-sm"
            >
              Explore all programs
              <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </Link>
          </div>

          <div className="mt-6 grid min-w-0 gap-4 sm:mt-8 lg:grid-cols-12 lg:gap-8">
            {/* Mobile Horizontal Pill Tabs (contained inside card width) */}
            <div className="min-w-0 w-full overflow-hidden lg:hidden">
              <div
                role="tablist"
                aria-label="Subjects and learning tracks"
                className="no-scrollbar flex w-full flex-nowrap items-center gap-2 overflow-x-auto pb-1"
              >
                {SUBJECT_TRACKS.map((track) => {
                  const isActive = track.id === activeTrack.id;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedId(track.id)}
                      className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-bold transition-all duration-200 ${
                        isActive
                          ? "bg-white text-[#6D1D7C] shadow-xs"
                          : "border border-white/20 bg-white/10 text-white/90 hover:bg-white/20"
                      }`}
                    >
                      {track.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Desktop Vertical Tabs */}
            <div
              role="tablist"
              aria-label="Subjects and learning tracks"
              className="hidden min-w-0 flex-col gap-2.5 lg:col-span-5 lg:flex"
            >
              {SUBJECT_TRACKS.map((track) => {
                const isActive = track.id === activeTrack.id;
                return (
                  <button
                    key={track.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedId(track.id)}
                    className={`cursor-pointer rounded-2xl px-5 py-4 text-left transition-all duration-200 ${
                      isActive
                        ? "border border-white/40 bg-white/18 text-white"
                        : "border border-white/10 bg-white/5 text-purple-100/85 hover:bg-white/12 hover:text-white"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-display text-lg font-bold sm:text-xl">
                          {track.name}
                        </p>
                        <p className="text-xs font-medium text-purple-100/80 sm:text-sm">
                          {track.subtitle}
                        </p>
                      </div>
                      <ArrowRight
                        className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                          isActive ? "translate-x-0.5 text-[#F59E0B]" : "opacity-60"
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Detail Card */}
            <div className="min-w-0 lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTrack.id}
                  role="tabpanel"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="flex h-full min-w-0 flex-col justify-between rounded-2xl bg-white p-5 shadow-lg sm:rounded-3xl sm:p-8"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                      <p className="text-[11px] font-bold tracking-wider text-[#EA580C] uppercase sm:text-xs">
                        {activeTrack.curricula.join(" · ")}
                      </p>
                      <span className="text-[11px] font-semibold text-[#6D1D7C] sm:text-xs">
                        {activeTrack.subtitle}
                      </span>
                    </div>

                    <h3 className="font-display mt-2 text-2xl font-extrabold text-[#1D1128] sm:text-3xl">
                      {activeTrack.name}
                    </h3>

                    <p className="mt-1.5 text-xs leading-relaxed font-semibold text-[#6D1D7C] sm:mt-2 sm:text-sm">
                      {activeTrack.levelsSummary}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-[#4A3B59] sm:mt-4 sm:text-base">
                      {activeTrack.description}
                    </p>

                    <ul className="mt-4 grid gap-2.5 sm:mt-5 sm:grid-cols-2">
                      {activeTrack.topics.map((topic) => (
                        <li
                          key={topic}
                          className="flex items-start gap-2 text-sm leading-snug font-medium text-[#2E1D3F]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#6D1D7C]" />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-col gap-3.5 border-t border-[#E9E2F2] pt-4 sm:mt-7 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:pt-5">
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold text-[#5B4B6B] uppercase sm:text-xs">
                        Lesson Format
                      </p>
                      <p className="text-sm font-bold text-[#1D1128]">
                        1-to-1 live online ·{" "}
                        <span className="font-medium text-[#4A3B59]">
                          Weekday &amp; weekend scheduling
                        </span>
                      </p>
                    </div>

                    <Link
                      href={`/book?subject=${encodeURIComponent(activeTrack.name)}`}
                      className="btn-purple inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-3 text-sm font-bold text-white sm:w-auto sm:px-6"
                    >
                      Ask about {activeTrack.name}
                      <ArrowRight className="h-4 w-4 shrink-0" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
