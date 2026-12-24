import type { Metadata } from "next";
import { FaqClient } from "./FaqClient";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about EnabledTutors free trial lessons, curricula, scheduling, and plans.",
};

export default function FaqPage() {
  return <FaqClient />;
}
