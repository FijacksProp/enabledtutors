import { Hero } from "@/components/Hero";
import { StatsBar } from "@/components/StatsBar";
import { ValueProps } from "@/components/ValueProps";
import { SubjectsExplorer } from "@/components/SubjectsExplorer";
import { HowItWorks } from "@/components/HowItWorks";
import { TutorsGrid } from "@/components/TutorsGrid";
import { Testimonials } from "@/components/Testimonials";
import { FinalCta } from "@/components/FinalCta";

export default function Home() {
  return (
    <>
      <Hero />
      <StatsBar />
      <ValueProps />
      <SubjectsExplorer />
      <HowItWorks />
      <TutorsGrid />
      <Testimonials />
      <FinalCta />
    </>
  );
}
