import type { Metadata } from "next";
import { BookClient } from "./BookClient";

export const metadata: Metadata = {
  title: "Book Your First Lesson",
  description:
    "Request a 60-minute 1-to-1 diagnostic first lesson with a vetted EnabledTutors mentor.",
};

export default function BookPage() {
  return <BookClient />;
}
