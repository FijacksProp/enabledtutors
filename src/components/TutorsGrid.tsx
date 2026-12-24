"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FEATURED_TUTORS } from "@/data/siteData";
import { Reveal } from "./MotionPrimitives";

export function TutorsGrid() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <Reveal>
        <div className="glass-peach rounded-3xl p-5 sm:rounded-[2.25rem] sm:p-10 lg:p-12">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-widest text-[#EA580C] uppercase">
                Meet Our Mentors
              </p>
              <h2 className="font-display mt-2 text-3xl leading-tight font-extrabold text-[#1D1128] sm:text-4xl">
                Say hello to the people your child will learn with
              </h2>
              <p className="mt-3 text-base text-[#4A3B59] sm:text-lg">
                Qualified, experienced, and vetted for patience—teaching Nigerian, British, and Coding tracks with warmth.
              </p>
            </div>

            <Link
              href="/tutors"
              className="glass-card inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-[#6D1D7C] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F6F1FC]"
            >
              See all tutors
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURED_TUTORS.map((tutor, idx) => (
              <Reveal key={tutor.id} delay={idx * 0.04}>
                <article className="glass-card flex h-full flex-col justify-between rounded-3xl bg-white p-6 transition-all duration-300 hover:-translate-y-1">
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
                        <h3 className="font-display text-xl font-bold text-[#1D1128]">
                          {tutor.name}
                        </h3>
                        <p className="text-xs font-bold text-[#6D1D7C]">
                          {tutor.subjects}
                        </p>
                      </div>
                    </div>

                    <p className="mt-4 text-xs font-semibold tracking-wide text-[#EA580C] uppercase">
                      {tutor.track}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#4A3B59]">
                      {tutor.bio}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[#E9E2F2] pt-4">
                    <Link
                      href={`/book?tutor=${encodeURIComponent(tutor.name)}&subject=${encodeURIComponent(tutor.subjects)}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6D1D7C] transition-colors hover:text-[#EA580C]"
                    >
                      Request a lesson with {tutor.name.split(" ")[0]}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
