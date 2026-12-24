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
    <div className="bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-bold tracking-widest text-[#EA580C] uppercase">
            About EnabledTutors
          </p>
          <h1 className="font-display mt-2 text-4xl leading-tight font-extrabold text-[#1D1128] sm:text-5xl">
            Personalized 1-to-1 education built to unlock confidence.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#4A3B59] sm:text-lg">
            EnabledTutors is the dedicated private tutoring network of{" "}
            <strong className="font-semibold text-[#1D1128]">
              {SITE_CONTACT.parentCompany}
            </strong>
            . We connect primary and high school students with experienced mentors for subject mastery, exam preparation, homework support, and practical coding skills.
          </p>
        </Reveal>

        <Reveal delay={0.06} className="mt-12">
          <div className="glass-lavender rounded-[2rem] p-7 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="text-xs font-bold tracking-widest text-[#6D1D7C] uppercase">
                  Our Approach · LearnENABLED
                </p>
                <h2 className="font-display mt-2 text-2xl font-extrabold text-[#1D1128] sm:text-3xl">
                  Why we insist on one tutor, one student
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#4A3B59]">
                  In a classroom of thirty, bright students often stay quiet when a topic moves too fast—and soon start believing they are &ldquo;just bad at Maths&rdquo; or &ldquo;not a science person.&rdquo; With one dedicated mentor, we slow down on shaky foundations, celebrate small wins, and turn hesitation into genuine mastery.
                </p>
              </div>
              <div className="rounded-2xl bg-white p-6 shadow-xs lg:col-span-5">
                <p className="text-xs font-bold tracking-wider text-[#EA580C] uppercase">
                  Part of Enabled Multiconcept
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#4A3B59]">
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
          </div>
        </Reveal>

        <div className="mt-14">
          <Reveal>
            <h2 className="font-display text-2xl font-extrabold text-[#1D1128] sm:text-3xl">
              How we select and train our tutors
            </h2>
          </Reveal>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {STANDARDS.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.05}>
                <div className="glass-card h-full rounded-3xl p-6 sm:p-7">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#6D1D7C]" />
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#1D1128]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#4A3B59] sm:text-base">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.08} className="mt-14">
          <div className="glass-dark flex flex-col justify-between gap-6 rounded-[2rem] p-8 sm:flex-row sm:items-center sm:p-10">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                Ready to meet the right tutor for your child?
              </h2>
              <p className="mt-2 text-sm text-purple-100/85 sm:text-base">
                Start with a 1-to-1 diagnostic session tailored to your child&apos;s goals.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/book"
                className="btn-orange inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white"
              >
                Book first lesson
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/tutors"
                className="glass-dark-tile inline-flex items-center rounded-full px-5 py-3 text-sm font-bold text-white hover:bg-white/15"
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
