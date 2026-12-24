"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const NAV_LINKS = [
  { label: "About", href: "/about" },
  { label: "Subjects & Exams", href: "/subjects" },
  { label: "Tutors", href: "/tutors" },
  { label: "FAQ", href: "/faq" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="glass-nav sticky top-0 z-40">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D1D7C]"
        >
          <Image
            src="/images/enabled-wordmark.png"
            alt="Enabled"
            width={114}
            height={38}
            priority
            unoptimized
            className="h-8 w-[96px] shrink-0 object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-[1.02] sm:h-9 sm:w-[108px]"
          />
          <span className="text-xs font-extrabold tracking-widest text-[#6D1D7C] uppercase">
            Tutors
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-semibold transition-colors ${
                  isActive
                    ? "text-[#6D1D7C] underline decoration-[#EA580C] decoration-2 underline-offset-8"
                    : "text-[#2E1D3F]/80 hover:text-[#6D1D7C]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/become-a-tutor"
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              pathname === "/become-a-tutor"
                ? "bg-[#F6F1FC] text-[#6D1D7C]"
                : "text-[#581C87] hover:bg-[#F6F1FC]"
            }`}
          >
            Become a tutor
          </Link>
          <Link
            href="/book"
            className="btn-purple inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-white"
          >
            Free first lesson
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="glass-card flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-[#581C87] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#E9E2F2] bg-white/95 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1.5 px-4 py-4 sm:px-6">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-3.5 py-2.5 text-base font-semibold transition-colors ${
                      isActive
                        ? "bg-[#F6F1FC] text-[#6D1D7C]"
                        : "text-[#2E1D3F] hover:bg-[#F6F1FC]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="mt-2 flex flex-col gap-2.5 border-t border-[#E9E2F2] pt-3">
                <Link
                  href="/become-a-tutor"
                  onClick={() => setMobileOpen(false)}
                  className="glass-lavender rounded-full px-4 py-2.5 text-center text-sm font-bold text-[#6D1D7C]"
                >
                  Become a tutor
                </Link>
                <Link
                  href="/book"
                  onClick={() => setMobileOpen(false)}
                  className="btn-purple inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold text-white"
                >
                  Book a free first lesson
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
