import type { Metadata } from "next";
import { SubjectsClient } from "./SubjectsClient";

export const metadata: Metadata = {
  title: "Subjects & Exams",
  description:
    "Explore 1-to-1 tutoring programs across Nigerian (WAEC, NECO, JAMB), British (11+, IGCSE, GCSE, A-Level), and Coding curricula.",
};

export default function SubjectsPage() {
  return <SubjectsClient />;
}
