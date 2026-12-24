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
        <div className="glass-purple rounded-[2.25rem] p-6 sm:p-10 lg:p-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-widest text-[#F59E0B] uppercase">
                Nigerian · British · Coding
              </p>
              <h2 className="font-display mt-2 text-3xl leading-tight font-extrabold text-white sm:text-4xl lg:text-[2.65rem]">
                Where does your child need a little help?
              </h2>
              <p className="mt-3 text-base leading-relaxed text-purple-100/90 sm:text-lg">
                Choose a subject to explore what we cover. Not sure where the gap is? Book a free diagnostic session and we&apos;ll assess it together.
              </p>
            </div>

            <Link
              href="/subjects"
              className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-white/20"
            >
              Explore all programs
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Left Vertical Tabs */}
            <div
              role="tablist"
              aria-label="Subjects and learning tracks"
              className="flex flex-col gap-2.5 lg:col-span-5"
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
                      <div>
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
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTrack.id}
                  role="tabpanel"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="flex h-full flex-col justify-between rounded-3xl bg-white p-6 shadow-lg sm:p-8"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-bold tracking-wider text-[#EA580C] uppercase">
                        {activeTrack.curricula.join(" · ")}
                      </p>
                      <span className="text-xs font-semibold text-[#6D1D7C]">
                        {activeTrack.subtitle}
                      </span>
                    </div>

                    <h3 className="font-display mt-2 text-2xl font-extrabold text-[#1D1128] sm:text-3xl">
                      {activeTrack.name}
                    </h3>

                    <p className="mt-2 text-xs font-semibold text-[#6D1D7C] sm:text-sm">
                      {activeTrack.levelsSummary}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-[#4A3B59] sm:text-base">
                      {activeTrack.description}
                    </p>

                    <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                      {activeTrack.topics.map((topic) => (
                        <li
                          key={topic}
                          className="flex items-start gap-2 text-sm font-medium text-[#2E1D3F]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#6D1D7C]" />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 flex flex-col gap-4 border-t border-[#E9E2F2] pt-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-xs font-semibold text-[#5B4B6B] uppercase">
                        Lead Mentor
                      </p>
                      <p className="text-sm font-bold text-[#1D1128]">
                        {activeTrack.featuredTutor.name} ·{" "}
                        <span className="font-medium text-[#4A3B59]">
                          {activeTrack.featuredTutor.role}
                        </span>
                      </p>
                    </div>

                    <Link
                      href={`/book?subject=${encodeURIComponent(activeTrack.name)}`}
                      className="btn-purple inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white"
                    >
                      Ask about {activeTrack.name}
                      <ArrowRight className="h-4 w-4" />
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
