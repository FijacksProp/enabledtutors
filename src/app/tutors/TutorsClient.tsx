"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FEATURED_TUTORS } from "@/data/siteData";
import { Reveal } from "@/components/MotionPrimitives";

const CURRICULUM_FILTERS = ["All", "Nigerian", "British", "Coding"] as const;

export function TutorsClient() {
  const [filter, setFilter] = useState<(typeof CURRICULUM_FILTERS)[number]>("All");

  const tutors =
    filter === "All"
      ? FEATURED_TUTORS
      : FEATURED_TUTORS.filter((t) => t.curriculum === filter);

  return (
    <div className="bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-bold tracking-widest text-[#EA580C] uppercase">
            Our Tutors
          </p>
          <h1 className="font-display mt-2 text-4xl leading-tight font-extrabold text-[#1D1128] sm:text-5xl">
            Patient, vetted mentors across every subject
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#4A3B59] sm:text-lg">
            Every EnabledTutors educator is interviewed for clarity, warmth, and curriculum expertise. Filter below or ask our team to recommend the best match.
          </p>
        </Reveal>

        <div
          role="tablist"
          aria-label="Filter tutors by curriculum"
          className="mt-8 flex flex-wrap gap-2.5"
        >
          {CURRICULUM_FILTERS.map((item) => {
            const active = filter === item;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(item)}
                className={`cursor-pointer rounded-full px-5 py-2.5 text-sm font-bold transition-colors ${
                  active
                    ? "bg-[#6D1D7C] text-white"
                    : "glass-card text-[#4A3B59] hover:bg-[#F6F1FC] hover:text-[#6D1D7C]"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tutors.map((tutor) => (
            <article
              key={tutor.id}
              className="glass-card flex flex-col justify-between rounded-3xl p-6"
            >
              <div>
                <div className="flex items-center gap-3.5">
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full">
                    <Image
                      src={
                        tutor.gender === "female"
                          ? "/images/tutor-female.jpg"
                          : "/images/tutor-male.jpg"
                      }
                      alt={tutor.name}
                      fill
                      sizes="48px"
                      unoptimized
                      className="scale-[1.28] object-cover"
                    />
                  </div>
                  <div>
                    <h2 className="font-display text-xl font-bold text-[#1D1128]">
                      {tutor.name}
                    </h2>
                    <p className="text-xs font-bold text-[#6D1D7C]">
                      {tutor.subjects}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-xs font-bold tracking-wide text-[#EA580C] uppercase">
                  {tutor.track}
                </p>
                <p className="mt-1 text-xs font-semibold text-[#5B4B6B]">
                  {tutor.experience}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#4A3B59]">
                  {tutor.bio}
                </p>
              </div>

              <div className="mt-5 border-t border-[#E9E2F2] pt-4">
                <Link
                  href={`/book?tutor=${encodeURIComponent(tutor.name)}&subject=${encodeURIComponent(tutor.subjects)}`}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#6D1D7C] hover:text-[#EA580C]"
                >
                  Book free trial with {tutor.name.split(" ")[0]}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <Reveal delay={0.05} className="mt-14">
          <div className="glass-lavender flex flex-col justify-between gap-5 rounded-3xl p-7 sm:flex-row sm:items-center sm:p-9">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-[#1D1128]">
                Not sure which tutor fits best?
              </h2>
              <p className="mt-1 text-sm text-[#4A3B59] sm:text-base">
                We have 30+ vetted tutors across our wider Enabled Multiconcept network—tell us your child&apos;s goals and we&apos;ll match them.
              </p>
            </div>
            <Link
              href="/book"
              className="btn-purple inline-flex w-fit shrink-0 items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white"
            >
              Match a tutor for me
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
