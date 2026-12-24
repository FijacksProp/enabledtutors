import type { Metadata } from "next";
import { TutorsClient } from "./TutorsClient";

export const metadata: Metadata = {
  title: "Our Tutors",
  description:
    "Meet vetted, patient EnabledTutors educators specializing in Nigerian, British, and Coding curricula.",
};

export default function TutorsPage() {
  return <TutorsClient />;
}
