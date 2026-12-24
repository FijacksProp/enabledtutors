export interface OutcomeStory {
  id: string;
  subject: string;
  before: string;
  after: string;
  student: string;
  track: string;
}

export interface SubjectTrack {
  id: string;
  name: string;
  subtitle: string;
  curricula: ("Nigerian" | "British" | "Coding")[];
  levelsSummary: string;
  description: string;
  topics: string[];
  featuredTutor: {
    name: string;
    role: string;
  };
}

export interface HowItWorksStep {
  number: string;
  title: string;
  description: string;
}

export interface TutorProfile {
  id: string;
  gender: "male" | "female";
  name: string;
  subjects: string;
  track: string;
  curriculum: "Nigerian" | "British" | "Coding";
  experience: string;
  bio: string;
}

export interface TestimonialItem {
  id: string;
  headline: string;
  tag: string;
  quote: string;
  badge: string;
  author: string;
}

export interface FaqItem {
  id: string;
  category: "Getting Started" | "Curricula & Exams" | "Lessons & Scheduling" | "Plans & Billing";
  question: string;
  answer: string;
}

export const SITE_CONTACT = {
  brandName: "EnabledTutors",
  parentCompany: "Enabled Multiconcept",
  parentUrl: "https://enabledmulticoncept.com/",
  phonePrimary: "+234 708 858 2690",
  phoneSecondary: "+234 806 518 7048",
  email: "info@enabledmulticoncept.com",
  whatsappNumber: "2347088582690",
};

export function getWhatsAppUrl(prefillMessage?: string) {
  const base = `https://wa.me/${SITE_CONTACT.whatsappNumber}`;
  if (!prefillMessage) return base;
  return `${base}?text=${encodeURIComponent(prefillMessage)}`;
}

export const HERO_OUTCOMES: OutcomeStory[] = [
  {
    id: "outcome-1",
    subject: "IGCSE & WAEC Maths",
    before: "Stuck at C/D",
    after: "A1 & A*",
    student: "Toluwanimi, now preparing for Further Maths",
    track: "British & Nigerian Track",
  },
  {
    id: "outcome-2",
    subject: "Sciences (JSS3 to SSS2)",
    before: "Exam anxiety",
    after: "Top of class",
    student: "Chisom, boosted Chemistry & Physics scores",
    track: "Exam Mastery",
  },
  {
    id: "outcome-3",
    subject: "Python & Web Coding",
    before: "Zero coding",
    after: "Built 3 apps",
    student: "Kelechi (Age 12), coding weekly with LearnENABLED",
    track: "Coding Track",
  },
];

export const STATS_ITEMS = [
  {
    value: "500+",
    label: "students matched across Nigerian, British & Coding tracks",
  },
  {
    value: "1-to-1",
    label: "dedicated lessons built around your child's pace and goals",
  },
  {
    value: "4.9/5",
    label: "parent rating for patience, clarity, and steady exam results",
  },
];

export const VALUE_PROPS = [
  {
    id: "one-to-one",
    title: "Always one-to-one",
    description:
      "Every lesson is one tutor and one student—zero crowded classrooms, so your child can ask every question freely.",
    tint: "sky" as const,
  },
  {
    id: "patient-tutors",
    title: "Vetted, patient tutors",
    description:
      "Selected not just for top academic degrees, but for how warmly and clearly they break down tough concepts.",
    tint: "peach" as const,
  },
  {
    id: "dual-curricula",
    title: "Nigerian, British & Coding",
    description:
      "Seamless support whether your child follows NERDC/WAEC/NECO/JAMB, Cambridge IGCSE/11+/GCSE, or builds tech skills.",
    tint: "lavender" as const,
  },
  {
    id: "fits-week",
    title: "Flexible around your week",
    description:
      "Online lessons scheduled around school runs, extra-curriculars, and family time—with homework & project guidance included.",
    tint: "card" as const,
  },
];

export const SUBJECT_TRACKS: SubjectTrack[] = [
  {
    id: "maths",
    name: "Mathematics",
    subtitle: "Primary to SSS3 & A-Level",
    curricula: ["Nigerian", "British"],
    levelsSummary: "Primary · BECE / JSS · 11+ & Common Entrance · WAEC / NECO · IGCSE / GCSE · A-Level",
    description:
      "From core numeracy and fractions to calculus and mechanics. We repair shaky foundations first so complex problem-solving clicks naturally.",
    topics: [
      "Number sense, fractions, ratios & word problems",
      "Algebra, geometry, trigonometry & graphs",
      "WAEC, JAMB, IGCSE & GCSE past-paper mastery",
      "Weekly homework & school test coaching",
    ],
    featuredTutor: {
      name: "Daniel Adeyemi",
      role: "Lead Maths & Further Maths Tutor",
    },
  },
  {
    id: "english",
    name: "English & Literacy",
    subtitle: "Primary to High School",
    curricula: ["Nigerian", "British"],
    levelsSummary: "KS1–KS3 · Common Entrance · 11+ · WAEC / NECO · IGCSE & GCSE English",
    description:
      "Clear reading comprehension, structured essay writing, grammar mastery, and articulate speaking—tailored to both Nigerian and British mark schemes.",
    topics: [
      "Phonics, reading fluency & comprehension",
      "Creative, persuasive & analytical essay writing",
      "Summary writing & lexis/structure for WAEC",
      "IGCSE & GCSE literature text analysis",
    ],
    featuredTutor: {
      name: "Amara Okafor",
      role: "English & 11+ Specialist",
    },
  },
  {
    id: "sciences",
    name: "Sciences",
    subtitle: "Biology, Chemistry & Physics",
    curricula: ["Nigerian", "British"],
    levelsSummary: "Primary Science · JSS Basic Science · SSS / WAEC / JAMB · IGCSE / GCSE · A-Level",
    description:
      "Real-world examples, visual diagrams, and step-by-step lab reasoning that turn Physics, Chemistry, and Biology from memorization into real understanding.",
    topics: [
      "Physics mechanics, electricity & calculations",
      "Organic, inorganic & stoichiometry in Chemistry",
      "Biology systems, genetics & structured answers",
      "Alternative-to-practical & exam technique",
    ],
    featuredTutor: {
      name: "Zainab Balogun",
      role: "Biology & Chemistry Mentor",
    },
  },
  {
    id: "exam-mastery",
    name: "Exam Mastery",
    subtitle: "Common Entrance, 11+, WAEC & IGCSE",
    curricula: ["Nigerian", "British"],
    levelsSummary: "Common Entrance · 11+ · BECE · WAEC / NECO · JAMB UTME · IGCSE / GCSE",
    description:
      "Structured LearnENABLED exam prep combining diagnostic gap checks, timed mock drills, and calm exam-day strategy so students walk in ready.",
    topics: [
      "Baseline diagnostic assessment in lesson one",
      "Verbal & quantitative reasoning (11+ / Common Entrance)",
      "Timed past-paper sprints with mark-scheme feedback",
      "High-yield revision plans before exam season",
    ],
    featuredTutor: {
      name: "Tunde Babatunde",
      role: "Exam Mastery Coach",
    },
  },
  {
    id: "coding",
    name: "Coding & Tech Skills",
    subtitle: "Ages 7 to 18 · Project-based",
    curricula: ["Coding"],
    levelsSummary: "Scratch (Ages 7–10) · Python · HTML / CSS / JavaScript · GCSE Computer Science",
    description:
      "Hands-on 1-to-1 coding lessons where kids and teens build real games, interactive websites, and Python projects—plus GCSE & WAEC Computing support.",
    topics: [
      "Visual logic & animations with Scratch",
      "Python fundamentals, loops & problem solving",
      "Modern web design with HTML, CSS & JavaScript",
      "Algorithms & GCSE Computer Science prep",
    ],
    featuredTutor: {
      name: "Samuel Eze",
      role: "Coding & Computer Science Tutor",
    },
  },
  {
    id: "homework",
    name: "Homework & Primary",
    subtitle: "Daily support & LearnENABLED tracks",
    curricula: ["Nigerian", "British", "Coding"],
    levelsSummary: "Primary 1–6 · Year 1–6 · JSS 1–3 · Year 7–9",
    description:
      "Consistent weekly mentorship for homework, school projects, and steady academic habits—giving busy parents peace of mind every school week.",
    topics: [
      "Guided homework & school project completion",
      "Catch-up blocks for missed school topics",
      "Study organization & note-taking habits",
      "Bi-weekly parent progress updates",
    ],
    featuredTutor: {
      name: "Ngozi Chukwu",
      role: "Primary & Junior School Mentor",
    },
  },
];

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    number: "01",
    title: "Tell us what your child needs",
    description:
      "Share their class/year, curriculum (Nigerian, British, or Coding), and where they need support via our booking page or WhatsApp.",
  },
  {
    number: "02",
    title: "We match the ideal tutor",
    description:
      "We pair your child with a vetted specialist matched to their curriculum, learning pace, and personality.",
  },
  {
    number: "03",
    title: "Try your first lesson free",
    description:
      "Experience a full 1-to-1 diagnostic session first—no pressure and no commitment until you love the fit.",
  },
  {
    number: "04",
    title: "Watch grades & confidence rise",
    description:
      "Weekly lessons with the same dedicated tutor, clear homework support, and regular progress notes for parents.",
  },
];

export const FEATURED_TUTORS: TutorProfile[] = [
  {
    id: "tutor-1",
    gender: "male",
    name: "Daniel Adeyemi",
    subjects: "Maths & Further Maths",
    track: "WAEC · IGCSE · A-Level",
    curriculum: "British",
    experience: "7+ years teaching Nigerian & Cambridge Maths",
    bio: "Makes complex algebra and calculus intuitive using visual step-by-step breakdowns.",
  },
  {
    id: "tutor-2",
    gender: "female",
    name: "Zainab Balogun",
    subjects: "Biology & Chemistry",
    track: "WAEC · JAMB · IGCSE",
    curriculum: "Nigerian",
    experience: "6+ years preparing SSS & GCSE science candidates",
    bio: "Connects science theory to everyday life and trains students on exact mark-scheme wording.",
  },
  {
    id: "tutor-3",
    gender: "male",
    name: "Samuel Eze",
    subjects: "Python, Web & Computing",
    track: "Coding · GCSE CS",
    curriculum: "Coding",
    experience: "5+ years mentoring young coders ages 8–18",
    bio: "Guides young learners from their first Scratch game to real Python and JavaScript apps.",
  },
  {
    id: "tutor-4",
    gender: "female",
    name: "Amara Okafor",
    subjects: "English & Verbal Reasoning",
    track: "11+ · Common Entrance · GCSE",
    curriculum: "British",
    experience: "8+ years in English Literature & entrance prep",
    bio: "Builds confident readers and expressive essay writers across British and Nigerian syllabi.",
  },
  {
    id: "tutor-5",
    gender: "male",
    name: "Tunde Babatunde",
    subjects: "Physics & Exam Mastery",
    track: "JAMB · WAEC · IGCSE",
    curriculum: "Nigerian",
    experience: "9+ years coaching high-scoring exam candidates",
    bio: "Known for calm exam coaching and turning calculation-shy learners into top scorers.",
  },
  {
    id: "tutor-6",
    gender: "female",
    name: "Ngozi Chukwu",
    subjects: "Primary All-Subjects",
    track: "Primary · Year 1–6 · BECE",
    curriculum: "Nigerian",
    experience: "6+ years supporting primary & junior secondary learners",
    bio: "Warm, structured mentor helping primary students build strong numeracy and homework habits.",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "test-1",
    headline: "“From dreading Maths to scoring A1!”",
    tag: "WAEC & IGCSE",
    quote:
      "My daughter used to freeze whenever Maths homework came up. After two terms with EnabledTutors, she asked for extra past papers on her own and cleared her WAEC and IGCSE Maths with top grades.",
    badge: "A1 in Maths · Lagos",
    author: "Mrs. Adebayo, Parent of Toluwanimi",
  },
  {
    id: "test-2",
    headline: "“Smooth switch to the British curriculum.”",
    tag: "British Track",
    quote:
      "When we relocated, Year 8 Science and English felt very different for my son. EnabledTutors matched him with a tutor who bridged both systems effortlessly within weeks.",
    badge: "Top Set · Year 8",
    author: "Dr. Osei, Parent of Kwame",
  },
  {
    id: "test-3",
    headline: "“He built his first Python project at 12.”",
    tag: "Coding",
    quote:
      "Instead of mindless screen time, my son now looks forward to his Saturday Python sessions. Watching him explain the quiz app he coded himself has been incredible.",
    badge: "Python Track · Age 12",
    author: "Mrs. Nwosu, Parent of Kelechi",
  },
  {
    id: "test-4",
    headline: "“Homework evenings are peaceful again.”",
    tag: "Primary",
    quote:
      "Between work and traffic, helping with Primary 5 assignments was exhausting. Having a patient EnabledTutors mentor three evenings a week transformed our whole family routine.",
    badge: "Primary 5 · Abuja",
    author: "Mr. Ibrahim, Parent of Fatima",
  },
  {
    id: "test-5",
    headline: "“Prepared calmly for 11+ & Common Entrance.”",
    tag: "Exam Mastery",
    quote:
      "No cramming or panic. The diagnostic check showed us the exact verbal reasoning gaps early, and our daughter passed both her top-choice entrance exams.",
    badge: "Passed Entrance · 11+",
    author: "Mrs. Williams, Parent of Sophia",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    category: "Getting Started",
    question: "Is the first lesson really free?",
    answer:
      "Yes. Your child receives a full 1-to-1 diagnostic trial lesson with their matched tutor at zero cost and with no payment details required upfront. You only decide on a plan afterward if you love the fit.",
  },
  {
    id: "faq-2",
    category: "Getting Started",
    question: "How quickly can you match a tutor?",
    answer:
      "Once you submit the booking form or message us on WhatsApp, our coordinator reviews your child's class, curriculum, and schedule and shares a tutor match within the same day.",
  },
  {
    id: "faq-3",
    category: "Curricula & Exams",
    question: "Which curricula do EnabledTutors cover?",
    answer:
      "We teach across the Nigerian curriculum (Primary, BECE, WAEC, NECO, JAMB), the British curriculum (KS1–KS3, 11+, Common Entrance, IGCSE/GCSE, A-Level), and practical Coding tracks (Scratch, Python, Web Development, and GCSE Computer Science).",
  },
  {
    id: "faq-4",
    category: "Curricula & Exams",
    question: "Can my child combine academic subjects with Coding or Homework support?",
    answer:
      "Yes. Many families schedule Maths or Sciences twice a week alongside a weekend Coding session or regular guided homework mentorship under our LearnENABLED plans.",
  },
  {
    id: "faq-5",
    category: "Lessons & Scheduling",
    question: "How do online lessons work and what do we need?",
    answer:
      "Lessons run live 1-to-1 using video and an interactive digital whiteboard. All your child needs is a laptop, tablet, or desktop with steady internet and a quiet corner to focus.",
  },
  {
    id: "faq-6",
    category: "Lessons & Scheduling",
    question: "What if we need to reschedule a lesson?",
    answer:
      "Life happens. Simply let your coordinator or tutor know at least 12 hours ahead and we will move the session to another slot that works for your family.",
  },
  {
    id: "faq-7",
    category: "Plans & Billing",
    question: "How are lesson plans structured?",
    answer:
      "We offer flexible weekly packages (from 1 to 5 sessions per week) tailored to your child's goals, whether short-term Exam Mastery sprints or steady term-long LearnENABLED support.",
  },
  {
    id: "faq-8",
    category: "Plans & Billing",
    question: "Do parents receive progress feedback?",
    answer:
      "Yes. Tutors share regular summaries covering topics mastered, homework completion, and next targets so you always know how your child is progressing.",
  },
];
