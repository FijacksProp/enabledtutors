import type { Metadata } from "next";
import { BecomeATutorClient } from "./BecomeATutorClient";

export const metadata: Metadata = {
  title: "Become a Tutor",
  description:
    "Apply to join the EnabledTutors network and mentor primary and high school learners 1-to-1 online.",
};

export default function BecomeATutorPage() {
  return <BecomeATutorClient />;
}
