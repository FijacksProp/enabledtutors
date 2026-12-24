import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";
import { SITE_CONTACT } from "@/data/siteData";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about EnabledTutors, our LearnENABLED teaching approach, and our parent organization Enabled Multiconcept.",
};

const STANDARDS = [
  {
    title: "Subject mastery + warmth",
    body: "Academic credentials are only half the check. Every tutor demonstrates how they explain difficult concepts calmly before joining.",
  },
  {
    title: "Built around the learner",
    body: "Whether a child learns visually, needs extra time on foundational steps, or wants stretch challenges, lessons adapt to them.",
  },
  {
    title: "Cross-curriculum fluency",
    body: "Our mentors work across Nigerian (NERDC, WAEC, JAMB), British (Primary, 11+, IGCSE, A-Level), and practical Coding tracks.",
  },
  {
    title: "Clear communication with parents",
    body: "You never have to guess how lessons are going—regular parent summaries track topics covered, homework, and exam readiness.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white py-10 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Clean Open Editorial Hero */}
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-xs font-bold tracking-widest text-[#EA580C] uppercase">
              About EnabledTutors
            </p>
            <h1 className="font-display mt-3 text-3xl leading-[1.12] font-extrabold text-[#1D1128] sm:text-5xl">
              Personalized 1-to-1 education built to unlock confidence.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#4A3B59] sm:mt-5 sm:text-lg">
              EnabledTutors is the private tutoring network of{" "}
              <strong className="font-semibold text-[#1D1128]">
                {SITE_CONTACT.parentCompany}
              </strong>
              . We pair primary and high school students with vetted mentors for core subjects, exam preparation, homework support, and coding.
            </p>
          </div>

          {/* Airy Hairline Stats Row (no cramped boxes) */}
          <dl className="mt-8 grid grid-cols-1 gap-6 border-y border-[#E9E2F2] py-6 sm:mt-10 sm:grid-cols-3 sm:gap-8 sm:py-7">
            <div>
              <dt className="font-display text-3xl font-extrabold text-[#6D1D7C] sm:text-4xl">
                200+
              </dt>
              <dd className="mt-1 text-sm text-[#4A3B59]">
                Students matched across Nigerian, British &amp; Coding tracks
              </dd>
            </div>
            <div>
              <dt className="font-display text-3xl font-extrabold text-[#EA580C] sm:text-4xl">
                1-to-1
              </dt>
              <dd className="mt-1 text-sm text-[#4A3B59]">
                Dedicated tutor built around your child&apos;s pace every session
              </dd>
            </div>
            <div>
              <dt className="font-display text-3xl font-extrabold text-[#1D1128] sm:text-4xl">
                4.9/5
              </dt>
              <dd className="mt-1 text-sm text-[#4A3B59]">
                Parent rating for patience, clarity, and steady progress
              </dd>
            </div>
          </dl>
        </Reveal>

        {/* Open Two-Column Approach Section (no nested congested cards) */}
        <Reveal delay={0.05} className="mt-12 sm:mt-16">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold tracking-widest text-[#6D1D7C] uppercase">
                Our Approach · LearnENABLED
              </p>
              <h2 className="font-display mt-2 text-2xl font-extrabold text-[#1D1128] sm:text-3xl">
                Why we insist on one tutor, one student
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A3B59]">
                In a classroom of thirty, bright students often stay quiet when a topic moves too fast—and soon start believing they are &ldquo;just bad at Maths&rdquo; or falling behind. With one dedicated mentor, we slow down on shaky foundations, celebrate small wins, and turn hesitation into genuine mastery.
              </p>
            </div>

            <div className="border-t border-[#E9E2F2] pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <p className="text-xs font-bold tracking-wider text-[#EA580C] uppercase">
                Part of Enabled Multiconcept
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4A3B59] sm:text-base">
                Alongside EnabledTutors and LearnENABLED, Enabled Multiconcept runs leadership, writing, and empowerment initiatives helping young learners grow beyond exams.
              </p>
              <a
                href={SITE_CONTACT.parentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#6D1D7C] hover:text-[#EA580C]"
              >
                Visit Enabled Multiconcept on Instagram
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </Reveal>

        <div className="mt-14 sm:mt-16">
          <Reveal>
            <h2 className="font-display text-2xl font-extrabold text-[#1D1128] sm:text-3xl">
              How we select and train our tutors
            </h2>
          </Reveal>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 sm:gap-5">
            {STANDARDS.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.05}>
                <div className="glass-card h-full rounded-2xl p-5 sm:rounded-3xl sm:p-7">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#6D1D7C]" />
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#1D1128] sm:text-xl">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#4A3B59] sm:mt-2 sm:text-base">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.08} className="mt-12 sm:mt-14">
          <div className="glass-dark flex flex-col justify-between gap-6 rounded-3xl p-6 sm:flex-row sm:items-center sm:rounded-[2rem] sm:p-10">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                Ready to meet the right tutor for your child?
              </h2>
              <p className="mt-2 text-sm text-purple-100/85 sm:text-base">
                Start with a 1-to-1 diagnostic session tailored to your child&apos;s goals.
              </p>
            </div>
            <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3">
              <Link
                href="/book"
                className="btn-orange inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 py-3 text-sm font-bold text-white sm:w-auto"
              >
                Book first lesson
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/tutors"
                className="glass-dark-tile inline-flex w-full items-center justify-center whitespace-nowrap rounded-full px-5 py-3 text-sm font-bold text-white hover:bg-white/15 sm:w-auto"
              >
                Browse tutors
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
