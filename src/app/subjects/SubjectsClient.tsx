"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SUBJECT_TRACKS } from "@/data/siteData";
import { Reveal } from "@/components/MotionPrimitives";

const FILTERS = ["All", "Nigerian", "British", "Coding"] as const;

const EXAM_PATHWAYS = [
  {
    region: "Nigerian Curriculum",
    exams: "Common Entrance · BECE · WAEC · NECO · JAMB UTME",
    summary:
      "Targeted syllabus coverage, past-question drills, and theory + objective strategy tailored to Nigerian examination boards.",
  },
  {
    region: "British Curriculum",
    exams: "Primary · 11+ Entrance · Cambridge IGCSE · GCSE · A-Level",
    summary:
      "Structured mark-scheme coaching, analytical writing, and extended problem solving for UK and international British schools.",
  },
  {
    region: "Coding & Tech Track",
    exams: "Scratch · Python · Web Dev · GCSE & WAEC Computer Science",
    summary:
      "Project-based coding mentorship helping ages 7–18 build real games, websites, and algorithmic thinking alongside school Computing.",
  },
];

export function SubjectsClient() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");

  const filteredTracks =
    filter === "All"
      ? SUBJECT_TRACKS
      : SUBJECT_TRACKS.filter((t) => t.curricula.includes(filter));

  return (
    <div className="bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Unique Hero: Airy Split Academic Catalog Header */}
        <Reveal>
          <div className="grid gap-8 border-b border-[#E9E2F2] pb-10 lg:grid-cols-12 lg:items-end lg:gap-10 lg:pb-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#F6F1FC] px-3.5 py-1.5 text-[11px] font-bold tracking-wider text-[#6D1D7C] uppercase sm:text-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-[#EA580C]" />
                Subjects &amp; Exam Mastery
              </div>
              <h1 className="font-display mt-3 text-3xl leading-[1.1] font-extrabold text-[#1D1128] sm:text-5xl">
                Structured 1-to-1 programs across every stage
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#4A3B59] sm:mt-4 sm:text-lg">
                From foundational numeracy and literacy to WAEC, IGCSE, and hands-on coding—filter by curriculum below to explore each track.
              </p>

              {/* Single-line Filter Bar on all screen sizes */}
              <div
                role="tablist"
                aria-label="Filter subjects by curriculum"
                className="mt-6 inline-flex w-full max-w-md items-center gap-1 rounded-full bg-[#F6F1FC] p-1 sm:w-auto sm:max-w-none sm:gap-1.5 sm:p-1.5"
              >
                {FILTERS.map((item) => {
                  const active = filter === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setFilter(item)}
                      className={`flex-1 cursor-pointer whitespace-nowrap rounded-full px-2 py-2 text-center text-xs font-bold transition-colors sm:flex-none sm:px-5 sm:py-2.5 sm:text-sm ${
                        active
                          ? "bg-[#6D1D7C] text-white shadow-xs"
                          : "text-[#4A3B59] hover:bg-white/70 hover:text-[#6D1D7C]"
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Minimal Curriculum Coverage Snapshot */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-3 lg:col-span-5">
              <button
                type="button"
                onClick={() => setFilter("Nigerian")}
                className={`cursor-pointer rounded-2xl border p-3.5 text-left transition-all sm:p-4 ${
                  filter === "Nigerian"
                    ? "border-[#6D1D7C] bg-[#F6F1FC]"
                    : "border-[#E9E2F2] bg-white hover:border-[#C9B6DF]"
                }`}
              >
                <p className="font-display text-lg font-extrabold text-[#1D1128] sm:text-xl">
                  NG
                </p>
                <p className="mt-1 text-[11px] leading-tight font-semibold text-[#6D1D7C] sm:text-xs">
                  Primary, BECE, WAEC &amp; JAMB
                </p>
              </button>

              <button
                type="button"
                onClick={() => setFilter("British")}
                className={`cursor-pointer rounded-2xl border p-3.5 text-left transition-all sm:p-4 ${
                  filter === "British"
                    ? "border-[#6D1D7C] bg-[#F6F1FC]"
                    : "border-[#E9E2F2] bg-white hover:border-[#C9B6DF]"
                }`}
              >
                <p className="font-display text-lg font-extrabold text-[#1D1128] sm:text-xl">
                  UK
                </p>
                <p className="mt-1 text-[11px] leading-tight font-semibold text-[#EA580C] sm:text-xs">
                  Primary, 11+, IGCSE &amp; A-Level
                </p>
              </button>

              <button
                type="button"
                onClick={() => setFilter("Coding")}
                className={`cursor-pointer rounded-2xl border p-3.5 text-left transition-all sm:p-4 ${
                  filter === "Coding"
                    ? "border-[#6D1D7C] bg-[#F6F1FC]"
                    : "border-[#E9E2F2] bg-white hover:border-[#C9B6DF]"
                }`}
              >
                <p className="font-display text-lg font-extrabold text-[#1D1128] sm:text-xl">
                  &lt;/&gt;
                </p>
                <p className="mt-1 text-[11px] leading-tight font-semibold text-[#2563EB] sm:text-xs">
                  Scratch, Python &amp; Web Dev
                </p>
              </button>
            </div>
          </div>
        </Reveal>

        {/* Subject Cards */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {filteredTracks.map((track) => (
            <article
              key={track.id}
              className="glass-card flex flex-col justify-between rounded-3xl p-6 sm:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold tracking-wider text-[#EA580C] uppercase">
                    {track.curricula.join(" · ")}
                  </span>
                  <span className="text-xs font-semibold text-[#6D1D7C]">
                    {track.subtitle}
                  </span>
                </div>

                <h2 className="font-display mt-2 text-2xl font-extrabold text-[#1D1128]">
                  {track.name}
                </h2>
                <p className="mt-1.5 text-xs font-semibold text-[#6D1D7C]">
                  {track.levelsSummary}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#4A3B59] sm:text-base">
                  {track.description}
                </p>

                <ul className="mt-5 space-y-2">
                  {track.topics.map((topic) => (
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

              <div className="mt-6 flex items-center justify-between border-t border-[#E9E2F2] pt-4">
                <p className="text-xs font-semibold text-[#5B4B6B]">
                  1-to-1 live online lessons
                </p>
                <Link
                  href={`/book?subject=${encodeURIComponent(track.name)}`}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#6D1D7C] hover:text-[#EA580C]"
                >
                  Book first lesson
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Exam Mastery Section */}
        <Reveal className="mt-16">
          <div className="glass-purple rounded-[2.25rem] p-7 sm:p-10">
            <p className="text-xs font-bold tracking-widest text-[#F59E0B] uppercase">
              Exam Mastery &amp; LearnENABLED Tracks
            </p>
            <h2 className="font-display mt-2 text-3xl font-extrabold text-white sm:text-4xl">
              Focused preparation for milestone exams
            </h2>
            <div className="mt-7 grid gap-5 lg:grid-cols-3">
              {EXAM_PATHWAYS.map((pathway) => (
                <div key={pathway.region} className="rounded-2xl bg-white p-6">
                  <p className="text-xs font-bold tracking-wider text-[#EA580C] uppercase">
                    {pathway.region}
                  </p>
                  <p className="mt-2 font-display text-lg font-bold text-[#1D1128]">
                    {pathway.exams}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A3B59]">
                    {pathway.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
