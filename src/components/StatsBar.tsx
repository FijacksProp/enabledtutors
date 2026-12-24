"use client";

import { STATS_ITEMS } from "@/data/siteData";
import { Reveal } from "./MotionPrimitives";

export function StatsBar() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <Reveal>
        <div className="glass-dark rounded-[2rem] p-6 sm:p-8 lg:p-10">
          <div className="grid gap-4 md:grid-cols-3 md:gap-6">
            {STATS_ITEMS.map((stat) => (
              <div
                key={stat.value}
                className="glass-dark-tile rounded-2xl p-5 transition-transform duration-300 hover:-translate-y-0.5 sm:p-6"
              >
                <p className="font-display text-4xl font-extrabold text-white sm:text-5xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-purple-100/85 sm:text-base">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
