import type { Metadata } from "next";
import { BookClient } from "./BookClient";

export const metadata: Metadata = {
  title: "Book a Free First Lesson",
  description:
    "Request a free 60-minute 1-to-1 diagnostic trial lesson with a vetted EnabledTutors mentor.",
};

export default function BookPage() {
  return <BookClient />;
}
