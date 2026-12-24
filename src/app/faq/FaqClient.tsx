"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, HelpCircle, Search } from "lucide-react";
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
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const normalizedQuery = query.trim().toLowerCase();
  const items = FAQ_ITEMS.filter((item) => {
    const matchesCategory = category === "All" || item.category === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    return (
      item.question.toLowerCase().includes(normalizedQuery) ||
      item.answer.toLowerCase().includes(normalizedQuery) ||
      item.category.toLowerCase().includes(normalizedQuery)
    );
  });

  return (
    <div className="bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Unique Hero: Centered Help-Desk Header with Live Search */}
        <Reveal className="text-center">
          <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F6F1FC] text-[#6D1D7C]">
            <HelpCircle className="h-6 w-6" />
          </div>
          <p className="mt-4 text-[11px] font-bold tracking-widest text-[#EA580C] uppercase sm:text-xs">
            Frequently Asked Questions
          </p>
          <h1 className="font-display mx-auto mt-2 max-w-2xl text-3xl leading-[1.12] font-extrabold text-[#1D1128] sm:text-5xl">
            Answers for parents &amp; students
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#4A3B59] sm:mt-4 sm:text-lg">
            Everything you need to know about our first diagnostic lesson, curricula, online setup, and flexible plans.
          </p>

          <div className="relative mx-auto mt-7 max-w-lg">
            <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#786889]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions (e.g. coding, reschedule, IGCSE)..."
              aria-label="Search frequently asked questions"
              className="glass-card w-full rounded-full py-3 pr-4 pl-11 text-sm text-[#1D1128] outline-none placeholder:text-[#786889] focus:border-[#6D1D7C] focus:ring-2 focus:ring-purple-100"
            />
          </div>
        </Reveal>

        {/* Single-line scrollable category pills on mobile */}
        <div
          role="tablist"
          aria-label="FAQ categories"
          className="no-scrollbar -mx-4 mt-7 flex flex-nowrap items-center gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0"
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
                className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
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

        <div className="mt-7 flex flex-col gap-3">
          {items.length === 0 ? (
            <div className="glass-card rounded-2xl px-6 py-8 text-center text-sm text-[#4A3B59]">
              No matching questions found. Try another search term or message us on WhatsApp.
            </div>
          ) : (
            items.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className="glass-card rounded-2xl">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? "" : item.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                  >
                    <div>
                      <span className="text-[11px] font-bold tracking-wider text-[#EA580C] uppercase">
                        {item.category}
                      </span>
                      <p className="font-display mt-1 text-base font-bold text-[#1D1128] sm:text-xl">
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
                    <div className="border-t border-[#E9E2F2] px-5 py-4 text-sm leading-relaxed text-[#4A3B59] sm:px-6 sm:text-base">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        <Reveal delay={0.05} className="mt-12">
          <div className="glass-peach flex flex-col justify-between gap-5 rounded-3xl p-7 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-[#1D1128]">
                Still have a question?
              </h2>
              <p className="mt-1 text-sm text-[#4A3B59]">
                Chat directly with our coordinator or book a first lesson.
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
                Book first lesson
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
