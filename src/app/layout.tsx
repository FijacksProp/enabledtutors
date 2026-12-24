import type { Metadata } from "next";
import { League_Spartan, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SiteShell } from "@/components/SiteShell";

const leagueSpartan = League_Spartan({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "EnabledTutors | Personalized 1-to-1 Tutoring for Primary & High School",
    template: "%s | EnabledTutors",
  },
  description:
    "Personalized 1-to-1 online tutoring across Nigerian, British, and Coding curricula. An educational arm of Enabled Multiconcept helping students build confidence and ace their exams.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${leagueSpartan.variable} ${plusJakarta.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-white text-[#1D1128] font-sans selection:bg-purple-100 selection:text-[#6D1D7C]">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
