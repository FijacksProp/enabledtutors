"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { FAQ_ITEMS, getWhatsAppUrl } from "@/data/siteData";
import { Reveal } from "@/components/MotionPrimitives";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

const CATEGORIES = [
  "All",
  "Getting Started",
  "Curricula & Exams",
  "Lessons & Scheduling",
  "Plans & Billing",
] as const;

export function FaqClient() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const items =
    category === "All"
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === category);

  return (
    <div className="bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-bold tracking-widest text-[#EA580C] uppercase">
            Frequently Asked Questions
          </p>
          <h1 className="font-display mt-2 text-4xl leading-tight font-extrabold text-[#1D1128] sm:text-5xl">
            Answers for parents &amp; students
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#4A3B59] sm:text-lg">
            Everything you need to know about our free diagnostic trial, curricula, online setup, and flexible plans.
          </p>
        </Reveal>

        <div
          role="tablist"
          aria-label="FAQ categories"
          className="mt-8 flex flex-wrap gap-2"
        >
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                  active
                    ? "bg-[#6D1D7C] text-white"
                    : "glass-card text-[#4A3B59] hover:bg-[#F6F1FC] hover:text-[#6D1D7C]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col gap-3">
          {items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="glass-card rounded-2xl">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? "" : item.id)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <div>
                    <span className="text-[11px] font-bold tracking-wider text-[#EA580C] uppercase">
                      {item.category}
                    </span>
                    <p className="font-display mt-1 text-lg font-bold text-[#1D1128] sm:text-xl">
                      {item.question}
                    </p>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#6D1D7C] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-[#E9E2F2] px-6 py-4 text-sm leading-relaxed text-[#4A3B59] sm:text-base">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <Reveal delay={0.05} className="mt-12">
          <div className="glass-peach flex flex-col justify-between gap-5 rounded-3xl p-7 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-[#1D1128]">
                Still have a question?
              </h2>
              <p className="mt-1 text-sm text-[#4A3B59]">
                Chat directly with our coordinator or book a free trial session.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={getWhatsAppUrl("Hello EnabledTutors! I have a question.")}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-[#1D1128] hover:bg-[#F6F1FC]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp us
              </a>
              <Link
                href="/book"
                className="btn-purple inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white"
              >
                Book free lesson
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
