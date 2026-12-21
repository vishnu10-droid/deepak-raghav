import type { LucideIcon } from "lucide-react";
import {
  Brain,
  BriefcaseBusiness,
  GraduationCap,
  MessageCircle,
  Mic,
  Sparkles,
  Target,
  TrendingUp,
  UsersRound,
} from "lucide-react";

export const telegramUrl = "https://t.me/deepakraghav23";
export const instagramUrl = "https://www.instagram.com/deepakraghav23/";
export const facebookUrl = "https://www.facebook.com/deepakraghav23";

export const photos = {
  hero: "https://deepakraghav.vercel.app/images/WhatsApp%20Image%202026-08-09%20at%2012.26.22%20AM.jpeg",
  about:
    "https://deepakraghav.vercel.app/images/WhatsApp%20Image%202026-08-09%20at%2012.26.25%20AM.jpeg",
  training:
    "https://deepakraghav.vercel.app/images/WhatsApp%20Image%202026-08-09%20at%2012.26.18%20AM.jpeg",
  transformation:
    "/programs/WhatsApp%20Unknown%202026-12-21%20at%202.41.27%20PM/WhatsApp%20Image%202026-12-21%20at%202.06.14%20PM.jpeg",
};

export const navItems = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Programs", to: "/programs" },
  { label: "Learning", to: "/learning" },
  { label: "Resources", to: "/resources" },
  { label: "Impact", to: "/impact" },
  { label: "Contact", to: "/contact" },
] as const;

export const metrics = [
  { value: 22, suffix: "+", label: "Years of industry experience" },
  { value: 100, suffix: "+", label: "Corporate organizations trained" },
  { value: 50, suffix: "K+", label: "Professionals & students mentored" },
  { value: 98, suffix: "%", label: "Interview success rate" },
];

export const pillars = [
  {
    icon: BriefcaseBusiness,
    title: "Corporate readiness",
    text: "Show up prepared for how organisations really work.",
  },
  {
    icon: MessageCircle,
    title: "Executive communication",
    text: "Make your thinking clear, persuasive and memorable.",
  },
  {
    icon: Target,
    title: "High-stakes interviews",
    text: "Prepare your story for the rounds that move careers.",
  },
  {
    icon: Sparkles,
    title: "Mindset mastery",
    text: "Replace hesitation with purposeful, repeatable action.",
  },
];

export type Program = {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  longDescription: string;
  duration: string;
  level: string;
  format: string;
  outcomes: string[];
  idealFor: string[];
  icon: LucideIcon;
};

export const programs: Program[] = [
  {
    slug: "interview-mastery-code",
    title: "Interview Mastery Code",
    eyebrow: "Make every answer count",
    description:
      "Turn your experience into a clear, compelling story for the interviews that can change your career.",
    longDescription:
      "A practical interview-preparation program for professionals who want to walk into high-stakes rounds with a clear story, calm structure and stronger answers. The work covers behavioral and executive rounds, storytelling frameworks and the salary conversation.",
    duration: "Timing shared on inquiry",
    level: "Job seekers · all levels",
    format: "1-on-1 or small group · live practice",
    outcomes: [
      "Navigate executive and behavioral rounds",
      "Build high-impact stories with proven frameworks",
      "Approach salary conversations with confidence",
      "Turn feedback into a repeatable preparation routine",
    ],
    idealFor: [
      "Active job seekers",
      "Professionals preparing for a promotion",
      "Final-round candidates",
    ],
    icon: Mic,
  },
  {
    slug: "executive-presence-leadership",
    title: "Executive Presence & Corporate Leadership",
    eyebrow: "Lead with intention",
    description:
      "Build the presence, communication and people leadership skills to move from managing work to inspiring teams.",
    longDescription:
      "Designed for managers and emerging leaders who want to command a room without changing who they are. Sessions focus on communication structure, decision-making presence, feedback and the everyday habits that build trust.",
    duration: "Timing shared on inquiry",
    level: "Managers · leaders",
    format: "Workshop or leadership cohort",
    outcomes: [
      "Command authority without losing authenticity",
      "Lead teams through clarity and trust",
      "Speak persuasively in high-stakes rooms",
      "Give feedback that moves people forward",
    ],
    idealFor: ["New managers", "Senior individual contributors", "Leadership teams"],
    icon: TrendingUp,
  },
  {
    slug: "communication-soft-skills-bootcamp",
    title: "10x Communication & Soft Skills Bootcamp",
    eyebrow: "Find your confident voice",
    description:
      "Replace hesitation with practical communication habits for presentations, collaboration and boardroom moments.",
    longDescription:
      "A hands-on communication lab for professionals and students. Expect structured speaking practice, presentation feedback, meeting habits and simple ways to make ideas land with the people in the room.",
    duration: "Timing shared on inquiry",
    level: "Professionals · students",
    format: "Bootcamp · group practice",
    outcomes: [
      "Speak with clarity in meetings and presentations",
      "Share ideas with confidence and structure",
      "Build stronger everyday professional relationships",
      "Handle questions without losing your thread",
    ],
    idealFor: [
      "Early- and mid-career professionals",
      "Students and graduates",
      "Teams that present often",
    ],
    icon: Sparkles,
  },
  {
    slug: "vip-career-transformation",
    title: "1-on-1 VIP Career Transformation",
    eyebrow: "A plan built around you",
    description:
      "Work privately with Deepak on a focused career plan, personalized practice and the next move that matters most.",
    longDescription:
      "A private mentorship track for people navigating a real career decision. Together you'll clarify the target, sharpen positioning, practice live interviews and leave with a plan you can act on immediately.",
    duration: "Personalised cadence",
    level: "Mid-career · executive",
    format: "Private 1-on-1 mentorship",
    outcomes: [
      "Get tailored resume and positioning strategy",
      "Practice with live, role-specific mock interviews",
      "Receive direct feedback against your career goals",
      "Leave with a focused next-step plan",
    ],
    idealFor: ["Career changers", "Senior professionals", "Executives preparing for a move"],
    icon: Target,
  },
  {
    slug: "personal-development-confidence",
    title: "Personal Development & Confidence",
    eyebrow: "Build self-belief",
    description:
      "Build self-awareness, confidence and a stronger sense of direction for personal and professional growth.",
    longDescription:
      "A practical program to help students and professionals recognise their strengths, communicate with confidence and practise habits that support meaningful personal and professional growth.",
    duration: "Timing shared on inquiry",
    level: "Students · professionals",
    format: "Personal development training · group or 1-on-1",
    outcomes: [
      "Build self-awareness and confidence",
      "Communicate strengths with clarity",
      "Develop purposeful personal growth habits",
      "Practise confidence in everyday situations",
    ],
    idealFor: [
      "Students and graduates",
      "Professionals building confidence",
      "People looking for personal growth",
    ],
    icon: Target,
  },
  {
    slug: "emotional-intelligence-professional-behaviour",
    title: "Emotional Intelligence & Professional Behaviour",
    eyebrow: "Strengthen people skills",
    description:
      "Develop emotional awareness, interpersonal effectiveness and professional habits that build stronger workplace relationships.",
    longDescription:
      "A practical program focused on understanding emotional responses, communicating with empathy and demonstrating effective professional behaviour across everyday workplace interactions.",
    duration: "Timing shared on inquiry",
    level: "Professionals · teams",
    format: "Interactive training workshop",
    outcomes: [
      "Recognise and manage emotional responses",
      "Listen and respond with empathy",
      "Strengthen professional behaviour at work",
      "Build interpersonal effectiveness",
    ],
    idealFor: [
      "Students preparing for professional settings",
      "Customer-facing teams",
      "Professionals who want stronger workplace relationships",
    ],
    icon: Brain,
  },
];

export type FrameworkStep = {
  number: string;
  title: string;
  short: string;
  detail: string;
  outcome: string;
  deliverables: string[];
  icon: LucideIcon;
};

export const frameworkSteps: FrameworkStep[] = [
  {
    number: "01",
    title: "Mindset & baseline assessment",
    short: "See what is holding your next move back.",
    detail:
      "Start with an honest look at your goals, current strengths and confidence gaps. We identify the bottlenecks that matter most so your work is focused from day one.",
    outcome: "A clear baseline and a personal growth priority.",
    deliverables: ["Career goals snapshot", "Strength and gap review", "A focused 30-day priority"],
    icon: Target,
  },
  {
    number: "02",
    title: "Strategic communication & narrative",
    short: "Make your value easy to understand.",
    detail:
      "Shape a compelling personal pitch, sharpen your executive presence and learn to communicate your experience with clarity in the moments that count.",
    outcome: "A confident narrative that sounds like you.",
    deliverables: ["Personal pitch", "Experience stories", "Presence and delivery notes"],
    icon: MessageCircle,
  },
  {
    number: "03",
    title: "High-stakes simulation",
    short: "Practise before the room is real.",
    detail:
      "Build confidence through realistic interview practice and real-world leadership scenarios, with feedback that turns each attempt into a stronger one.",
    outcome: "Composure, preparation and practical feedback.",
    deliverables: ["Live mock rounds", "Scenario practice", "Feedback and retry plan"],
    icon: BriefcaseBusiness,
  },
  {
    number: "04",
    title: "High-value placement & 10x growth",
    short: "Turn readiness into a sustainable next chapter.",
    detail:
      "Prepare to evaluate opportunities, negotiate with confidence and keep growing into the leader and professional you want to become.",
    outcome: "A next-step plan built for lasting growth.",
    deliverables: ["Opportunity checklist", "Negotiation preparation", "90-day growth plan"],
    icon: TrendingUp,
  },
];

export type Resource = {
  title: string;
  label: string;
  description: string;
  points: string[];
};

export const ebookResources: Resource[] = [
  {
    title: "The Interview Mastery Code",
    label: "Ebook · Career",
    description:
      "A practical preparation guide for stronger stories, sharper answers and a more confident interview day.",
    points: [
      "Shape a concise 60-second introduction",
      "Structure your examples with the STAR method",
      "Prepare thoughtful questions for the hiring team",
    ],
  },
  {
    title: "Build Unshakeable Confidence",
    label: "Ebook · Personality",
    description:
      "Simple, repeatable ways to steady your nerves, trust your voice and show up fully in high-pressure moments.",
    points: [
      "Reframe nervous energy as readiness",
      "Build a pre-performance routine that works",
      "Replace self-doubt with evidence-based confidence",
    ],
  },
  {
    title: "Communication That Creates Opportunities",
    label: "Ebook · Communication",
    description:
      "A field guide to speaking with clarity in meetings, presentations and everyday leadership conversations.",
    points: [
      "Lead with the point, then give context",
      "Make recommendations clear and actionable",
      "Close conversations with an agreed next step",
    ],
  },
];

export const toolResources: Resource[] = [
  {
    title: "Interview Preparation Checklist",
    label: "Guide · Interview",
    description:
      "A one-page checklist covering research, stories, questions and the day-of routine.",
    points: [
      "Research the role and the team",
      "Prepare three flexible stories",
      "Plan your day-of logistics",
    ],
  },
  {
    title: "Resume Building Guide",
    label: "Guide · Career",
    description:
      "Turn your experience into a resume that reads clearly and survives the first scan.",
    points: [
      "Lead each role with an outcome",
      "Keep the formatting scannable",
      "Tailor the top third to the role",
    ],
  },
  {
    title: "Communication Skills Worksheet",
    label: "Worksheet · Communication",
    description:
      "Short exercises to practise structure, listening and delivery in everyday conversations.",
    points: ["Map a message in one line", "Practise the pause", "Rewrite one email for clarity"],
  },
  {
    title: "Goal Setting Template",
    label: "Template · Growth",
    description:
      "A simple template to turn an ambition into a measurable outcome and a weekly rhythm.",
    points: [
      "Define one measurable outcome",
      "Choose a weekly rhythm",
      "Review and adjust every week",
    ],
  },
  {
    title: "Career Growth Roadmap",
    label: "Template · Career",
    description: "Map the skills, proof and conversations that move you toward your next role.",
    points: [
      "Locate where you are today",
      "Name the next role you want",
      "List the proof you need to build",
    ],
  },
];

export const resources: Resource[] = [...ebookResources, ...toolResources];

export const quickNotes = [
  {
    tag: "Interview prep",
    title: "Build your 60-second introduction",
    text: "Present role, proof and direction: who you are, what you have delivered, and the next move you want.",
  },
  {
    tag: "Storytelling",
    title: "Turn experience into STAR stories",
    text: "Situation, Task, Action, Result. Keep the action specific and close with the measurable result.",
  },
  {
    tag: "Executive presence",
    title: "The meeting-opening checklist",
    text: "Lead with the decision you need, give two supporting points, then name the next step.",
  },
  {
    tag: "Negotiation",
    title: "Questions before you accept",
    text: "Clarify scope, growth path, review cycle and the full package before discussing the final number.",
  },
];

export const faqs = [
  {
    question: "How are the programs delivered?",
    answer:
      "The format depends on the program and your goals: live 1-on-1 sessions, small-group cohorts or corporate workshops. During an enquiry, Deepak can help you choose the right format and share the current schedule before you commit.",
  },
  {
    question: "What happens in a mock interview?",
    answer:
      "You practise realistic interview rounds, including behavioral and executive-level questions. The session focuses on your story, clarity, confidence and the next improvement to make—with direct feedback after each round.",
  },
  {
    question: "Can I book one-on-one mentorship?",
    answer:
      "Yes. The 1-on-1 VIP Career Transformation program is designed around your role, goals and upcoming career decisions, with tailored practice and feedback.",
  },
  {
    question: "Are workshops available for corporate teams?",
    answer:
      "Yes. Corporate workshops can focus on leadership, executive communication, interview readiness or professional soft skills. Use the strategy-session form to share your team's needs, size and timing.",
  },
  {
    question: "How long does a program take?",
    answer:
      "Timing depends on the program and cohort. Some engagements are a focused workshop; others run across several weeks. Share what you are working toward and the current schedule can be confirmed before you enrol.",
  },
  {
    question: "How do I join the Inspire 10x Telegram community?",
    answer:
      "Use any Telegram community link on this site to open the Inspire 10x channel directly. You can join there for updates, practical career guidance and new resource drops.",
  },
  {
    question: "Is coaching available online or in person?",
    answer:
      "Both can be arranged depending on location and format. Online sessions are the most flexible; corporate workshops can be planned for in-person delivery when the details fit.",
  },
  {
    question: "Who are the programs for?",
    answer:
      "Job seekers, early- and mid-career professionals, managers, senior leaders and corporate teams all work with Deepak. The right starting point depends on the moment you are preparing for.",
  },
  {
    question: "How do I choose the right program?",
    answer:
      "Start with the moment you want to handle better: an interview, a leadership step, everyday communication or a private career plan. If you are unsure, book a strategy session and Deepak will map it with you.",
  },
  {
    question: "How do I get started?",
    answer:
      "Book a strategy session, send a message through the contact page or join the Telegram community. You will leave the first conversation with a clearer next step.",
  },
];

export const audiences = [
  "Job seekers",
  "Mid-career professionals",
  "Managers & senior leaders",
  "Corporate teams",
  "Students & graduates",
  "Founders",
];

export const principles = [
  {
    title: "Practice over theory",
    text: "Every conversation ends with something you can try, say or prepare before the next one.",
  },
  {
    title: "Clarity before confidence",
    text: "Confidence gets easier when the story, the target and the next step are clear.",
  },
  {
    title: "Momentum you can keep",
    text: "The goal is not a one-time push. It is a repeatable way of growing into the next version of your career.",
  },
];

export const journey = [
  {
    label: "Inside organisations",
    text: "More than two decades of corporate experience across real teams, decisions and leadership rooms.",
  },
  {
    label: "Across the classroom",
    text: "100+ organisations trained in leadership, communication and interview readiness.",
  },
  {
    label: "One conversation at a time",
    text: "50,000+ professionals and students mentored toward clearer, stronger next steps.",
  },
  {
    label: "The next 10x",
    text: "A focused, practical partnership built around where you want to go next.",
  },
];

export const impactMoments = [
  {
    icon: Mic,
    title: "Interview breakthroughs",
    text: "Clearer stories, calmer answers and stronger final rounds for people navigating real career moves.",
  },
  {
    icon: TrendingUp,
    title: "Leadership presence",
    text: "Managers finding their voice in high-stakes rooms without losing the style that makes them trusted.",
  },
  {
    icon: GraduationCap,
    title: "Campus to corporate",
    text: "Students and graduates learning how professional communication actually works before day one.",
  },
];

export const corporateFormats = [
  {
    icon: UsersRound,
    title: "Leadership offsites",
    text: "A focused day on presence, communication and leading through trust.",
  },
  {
    icon: Mic,
    title: "Interview readiness labs",
    text: "Live practice and feedback for teams hiring at scale or preparing internal moves.",
  },
  {
    icon: MessageCircle,
    title: "Communication bootcamps",
    text: "Practical speaking, presentation and meeting habits for teams that work across functions.",
  },
  {
    icon: GraduationCap,
    title: "Campus to corporate",
    text: "The unwritten rules of professional communication, made practical for early talent.",
  },
];

export const bookingSteps = [
  {
    number: "01",
    title: "Tell us where you are",
    text: "Share your role, goal and the moment you are preparing for.",
  },
  {
    number: "02",
    title: "Choose the right path",
    text: "Deepak's team helps you pick the program or session format that fits.",
  },
  {
    number: "03",
    title: "Start with a plan",
    text: "You leave the first conversation with a clearer next step.",
  },
];
