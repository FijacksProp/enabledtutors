# EnabledTutors

Personalized 1-to-1 online tutoring website for **EnabledTutors** (an educational arm of [Enabled Multiconcept](https://www.instagram.com/enabledmulticoncept/)), covering Nigerian, British, and Coding curricula.

## Tech Stack

- **Framework:** Next.js 15 (App Router) & React 19
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`)
- **Typography:** `League_Spartan` & `Plus_Jakarta_Sans` (`next/font/google`)
- **Animation & Icons:** `framer-motion`, `lucide-react`

## Getting Started

```bash
npm install
npm run dev
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000) in your browser.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start development server on `127.0.0.1` |
| `npm run build` | Build production bundle |
| `npm run start` | Start production server on `127.0.0.1` |
| `npm run typecheck` | Run TypeScript type checking (`tsc --noEmit`) |

> On Windows PowerShell with script execution restrictions, use `npm.cmd` (e.g., `npm.cmd run typecheck`).

## Project Structure

- `src/app/` — App Router pages (`/` home, `/about`, `/subjects`, `/tutors`, `/faq`, `/book`, `/become-a-tutor`, `/privacy`, `/terms`)
- `src/components/` — Shared layout, hero, interactive sections, and motion primitives
- `src/data/siteData.ts` — Centralized content, contact details, WhatsApp helper, subjects, tutors, testimonials, and FAQs
- `public/images/` — Brand wordmark, hero image, tutor portraits, and WhatsApp icon

## Notes

- Booking (`/book`) and tutor application (`/become-a-tutor`) forms generate pre-filled WhatsApp and email (`mailto:`) handoff messages with no backend required.
- Individual tutor portraits are pending from the team; cards currently share placeholder photos by gender.
