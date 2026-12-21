import type { LucideIcon } from "lucide-react";
import {
  BookOpen,
  Headphones,
  MessageCircle,
  Mic,
  PlayCircle,
  Sparkles,
  Target,
} from "lucide-react";

export type LearningFormat = {
  index: string;
  title: string;
  text: string;
  linkLabel: string;
  icon: LucideIcon;
  tone: "video" | "audio" | "ebook";
} & ({ href: string; to?: never } | { to: "/resources"; href?: never });

export const learningFormats: LearningFormat[] = [
  {
    index: "01",
    title: "Video Learning",
    text: "In-depth sessions, practical tips and real examples for real-world success.",
    linkLabel: "Explore Videos",
    icon: PlayCircle,
    tone: "video",
    href: "#sessions",
  },
  {
    index: "02",
    title: "Audio Learning",
    text: "Short, focused audio sessions to build confidence, focus and a positive mindset.",
    linkLabel: "Explore Audio",
    icon: Headphones,
    tone: "audio",
    href: "#audio-series",
  },
  {
    index: "03",
    title: "Ebooks & Resources",
    text: "Guides, checklists and practical material you can apply the same day.",
    linkLabel: "Explore Resources",
    icon: BookOpen,
    tone: "ebook",
    to: "/resources",
  },
];

export type LearningSession = {
  title: string;
  duration: string;
  tags: string[];
  icon: LucideIcon;
  tone: "gold" | "green" | "blue" | "rose";
  summary: string;
  takeaways: string[];
};

export const learningSessions: LearningSession[] = [
  {
    title: "How to Build Interview Confidence",
    duration: "12:34",
    tags: ["Interview", "Confidence"],
    icon: Mic,
    tone: "gold",
    summary:
      "A practical walkthrough for the nerves before and during an interview: how to prepare your story, settle your breathing and answer with structure.",
    takeaways: [
      "Prepare three stories that cover most interview questions",
      "Use the pause instead of filling it with filler words",
      "Close strong with a question and a clear next step",
    ],
  },
  {
    title: "Turn Anxiety into Performance",
    duration: "10:21",
    tags: ["Mindset", "Career"],
    icon: Sparkles,
    tone: "green",
    summary:
      "Anxiety is energy without direction. This session shows how to channel it into focus before a presentation, an interview or a big conversation.",
    takeaways: [
      "Reframe the physical signs of nerves as readiness",
      "Anchor your attention on the message, not yourself",
      "Build a short pre-performance routine you can repeat",
    ],
  },
  {
    title: "Communication Skills for Career Growth",
    duration: "15:08",
    tags: ["Communication", "Skills"],
    icon: MessageCircle,
    tone: "blue",
    summary:
      "The habits that make your ideas land: leading with the point, listening for the decision and making the next step obvious.",
    takeaways: [
      "Open with the headline, then give the context",
      "Keep recommendations short, specific and actionable",
      "Close every conversation with an agreed next step",
    ],
  },
  {
    title: "Set Goals and Stay Consistent",
    duration: "08:56",
    tags: ["Growth", "Productivity"],
    icon: Target,
    tone: "rose",
    summary:
      "A grounded approach to goal setting that survives a busy calendar: define the outcome, shrink the first step and design your follow-through.",
    takeaways: [
      "Turn a vague ambition into one measurable outcome",
      "Choose a weekly rhythm instead of a daily streak",
      "Review, adjust and keep the promise you made to yourself",
    ],
  },
];
