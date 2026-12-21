import { useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  ClipboardCheck,
  Clock3,
  FileText,
  Headphones,
  Layers,
  Megaphone,
  MessagesSquare,
  Mic,
  MoreVertical,
  Play,
  PlayCircle,
  Sparkles,
  Target,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

import { useBooking } from "@/components/site/booking-context";
import { LeadForm } from "@/components/site/lead-form";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ebookResources, photos, telegramUrl, toolResources } from "@/lib/site-data";

export const Route = createFileRoute("/resources")({
  head: () => ({
    meta: [
      { title: "Resources & Ebooks | Deepak Raghav" },
      {
        name: "description",
        content:
          "A curated resource center from Deepak Raghav: ebooks, audio sessions, video learning, practical guides and templates for career, confidence and communication growth.",
      },
      { property: "og:title", content: "Resources & Ebooks | Deepak Raghav" },
      {
        property: "og:description",
        content:
          "Ebooks, audio sessions, videos and practical tools for your personal and professional growth.",
      },
    ],
  }),
  component: ResourcesPage,
});

const categories: { id: string; label: string; icon: LucideIcon }[] = [
  { id: "ebooks", label: "Ebooks", icon: BookOpen },
  { id: "audio", label: "Audio Learning", icon: Headphones },
  { id: "videos", label: "Video Learning", icon: PlayCircle },
  { id: "guides", label: "Practical Guides", icon: ClipboardCheck },
  { id: "templates", label: "Templates & Tools", icon: Layers },
];

const coverIcons: LucideIcon[] = [Mic, Sparkles, Megaphone];

const toolIcons: LucideIcon[] = [ClipboardCheck, FileText, MessagesSquare, Target, TrendingUp];

const audioTracks = [
  { title: "Build Interview Confidence", duration: "08:24" },
  { title: "Overcome Interview Anxiety", duration: "10:17" },
  { title: "Daily Mindset for Success", duration: "06:49" },
];

const wavePattern = [
  10, 18, 8, 22, 14, 26, 12, 20, 9, 24, 16, 11, 21, 13, 25, 8, 17, 23, 10, 19, 15, 7,
];

type VideoSession = {
  title: string;
  duration: string;
  tags: string[];
  image: string;
  position: string;
  summary: string;
  takeaways: string[];
};

const videoSessions: VideoSession[] = [
  {
    title: "How to Build Interview Confidence",
    duration: "12:34",
    tags: ["Interview", "Confidence"],
    image: photos.hero,
    position: "center 18%",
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
    image: photos.about,
    position: "center 30%",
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
    image: photos.training,
    position: "center 40%",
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
    image: photos.hero,
    position: "center 8%",
    summary:
      "A grounded approach to goal setting that survives a busy calendar: define the outcome, shrink the first step and design your follow-through.",
    takeaways: [
      "Turn a vague ambition into one measurable outcome",
      "Choose a weekly rhythm instead of a daily streak",
      "Review, adjust and keep the promise you made to yourself",
    ],
  },
];

const howToSteps = [
  {
    icon: Layers,
    title: "Choose your format",
    text: "Ebooks for depth, audio for momentum, videos for demonstration and tools for the work itself.",
  },
  {
    icon: BookOpen,
    title: "Request what you want to keep",
    text: "Every ebook, guide and template is free. Leave your details and the full resource reaches your inbox.",
  },
  {
    icon: Sparkles,
    title: "Apply it this week",
    text: "Each resource closes with one action you can try before the week is over.",
  },
];

function ResourcesPage() {
  const { openBooking } = useBooking();
  const videoRail = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState("ebooks");
  const [howToOpen, setHowToOpen] = useState(false);
  const [requestResource, setRequestResource] = useState<string | null>(null);
  const [activeVideo, setActiveVideo] = useState<VideoSession | null>(null);

  const scrollVideos = (direction: number) => {
    videoRail.current?.scrollBy({ left: direction * 300, behavior: "smooth" });
  };

  return (
    <div className="rx-page">
      {/* Hero */}
      <section className="hx-hero rx-hero" aria-labelledby="rx-hero-title">
        <div className="hx-hero-glow" aria-hidden="true" />
        <div className="hx-hero-grid page-width">
          <div className="hx-hero-copy">
            <nav className="rx-crumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>Resources</span>
            </nav>
            <p className="hx-eyebrow">Resource Center</p>
            <h1 id="rx-hero-title" className="hx-hero-title">
              Practical Resources for Your Personal &amp; <em>Professional Growth.</em>
            </h1>
            <p className="hx-hero-lede">
              A curated collection of ebooks, audio sessions, videos, guides and practical tools to
              help you build confidence, master interviews and grow in your career.
            </p>
            <div className="hx-hero-actions">
              <a className="hx-btn hx-btn-gold" href="#ebooks">
                Explore Resources <ArrowRight size={15} aria-hidden="true" />
              </a>
              <button
                type="button"
                className="hx-btn hx-btn-ghost"
                onClick={() => setHowToOpen(true)}
              >
                <Play size={13} aria-hidden="true" /> How to Use (1 min)
              </button>
            </div>
          </div>

          <div className="hx-hero-visual">
            <div className="hx-portrait-ring" aria-hidden="true" />
            <div className="hx-portrait">
              <img
                src={photos.hero}
                alt="Deepak Raghav, career coach and corporate trainer"
                fetchPriority="high"
                decoding="async"
              />
            </div>
            <div className="hx-exp-seal" aria-label="22 plus years of experience">
              <span>
                <b>22+</b>
                <small>
                  Years of
                  <br />
                  Experience
                </small>
              </span>
            </div>
            <span className="hx-signature" aria-hidden="true">
              Deepak Raghav
            </span>
          </div>
        </div>
      </section>

      {/* Category navigation */}
      <div className="rx-category-wrap page-width">
        <nav className="rx-categories" aria-label="Resource categories" data-reveal>
          {categories.map((category) => {
            const CategoryIcon = category.icon;
            return (
              <a
                key={category.id}
                href={`#${category.id}`}
                className={`rx-category ${activeCategory === category.id ? "is-active" : ""}`}
                onClick={() => setActiveCategory(category.id)}
              >
                <CategoryIcon size={19} aria-hidden="true" />
                <span>{category.label}</span>
              </a>
            );
          })}
        </nav>
      </div>

      {/* Featured ebooks */}
      <section className="hx-section rx-ebooks" id="ebooks" aria-labelledby="rx-ebooks-title">
        <div className="page-width rx-ebooks-grid">
          <div className="rx-ebooks-intro" data-reveal>
            <p className="hx-eyebrow">Featured Resources</p>
            <h2 id="rx-ebooks-title" className="hx-h2">
              Ebooks for Career, Confidence <em>and Success.</em>
            </h2>
            <p className="hx-lede">
              Practical, easy-to-follow ebooks with proven strategies and real-world examples.
            </p>
            <button
              type="button"
              className="hx-btn hx-btn-gold rx-intro-btn"
              onClick={() => setRequestResource(ebookResources[0]?.title ?? null)}
            >
              View All Ebooks <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>

          <div className="rx-ebook-cards">
            {ebookResources.map((resource, index) => {
              const CoverIcon = coverIcons[index] ?? BookOpen;
              return (
                <article className="rx-ebook-card" key={resource.title} data-reveal>
                  <div className={`rx-cover rx-cover-${index + 1}`} aria-hidden="true">
                    <span className="rx-cover-top">
                      INSPIRE 10× <i>FIELD NOTES · 0{index + 1}</i>
                    </span>
                    <span className="rx-cover-emblem">
                      <CoverIcon size={22} />
                      <span className="rx-cover-rings" />
                    </span>
                    <span className="rx-cover-title">{resource.title}</span>
                    <span className="rx-cover-rule" />
                    <span className="rx-cover-foot">
                      DEEPAK RAGHAV <ArrowUpRight size={10} />
                    </span>
                  </div>
                  <div className="rx-ebook-body">
                    <h3>{resource.title}</h3>
                    <div className="rx-ebook-meta">
                      <span>
                        <BookOpen size={12} aria-hidden="true" /> {resource.label}
                      </span>
                      <button
                        type="button"
                        className="rx-arrow"
                        onClick={() => setRequestResource(resource.title)}
                        aria-label={`Get ${resource.title}`}
                      >
                        <ArrowRight size={14} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Audio learning */}
      <section className="hx-section rx-audio" id="audio" aria-labelledby="rx-audio-title">
        <div className="page-width">
          <div className="rx-audio-band" data-reveal>
            <div className="rx-audio-art" aria-hidden="true">
              <span className="rx-audio-orbit" />
              <span className="rx-audio-disc">
                <Headphones size={40} />
              </span>
              <span className="rx-audio-bars">
                {Array.from({ length: 9 }).map((_, index) => (
                  <span key={index} />
                ))}
              </span>
            </div>

            <div className="rx-audio-copy">
              <p className="hx-eyebrow">Audio Learning</p>
              <h2 id="rx-audio-title" className="hx-h2">
                Learn On the Go with <em>Audio Sessions.</em>
              </h2>
              <p className="hx-lede">
                Short, powerful audio lessons for daily growth, mindset and interview preparation.
              </p>
              <a
                className="hx-btn hx-btn-gold rx-audio-btn"
                href={telegramUrl}
                target="_blank"
                rel="noreferrer"
              >
                <Headphones size={15} aria-hidden="true" /> Browse Audio Series{" "}
                <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>

            <div className="rx-audio-list" aria-label="Audio sessions">
              {audioTracks.map((track, trackIndex) => (
                <a
                  className="rx-audio-row"
                  href={telegramUrl}
                  target="_blank"
                  rel="noreferrer"
                  key={track.title}
                  aria-label={`Listen to ${track.title} on Telegram`}
                >
                  <span className="rx-audio-play">
                    <Play size={12} fill="currentColor" aria-hidden="true" />
                  </span>
                  <span className="rx-audio-title">{track.title}</span>
                  <span className="rx-audio-time">{track.duration}</span>
                  <span className="rx-wave" aria-hidden="true">
                    {wavePattern.map((_, waveIndex) => (
                      <span
                        key={waveIndex}
                        style={{
                          height: `${wavePattern[(waveIndex + trackIndex * 4) % wavePattern.length]}px`,
                        }}
                      />
                    ))}
                  </span>
                  <MoreVertical className="rx-audio-more" size={14} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Video learning */}
      <section className="hx-section rx-videos" id="videos" aria-labelledby="rx-videos-title">
        <div className="page-width">
          <div className="rx-videos-head" data-reveal>
            <div>
              <p className="hx-eyebrow">Video Learning</p>
              <h2 id="rx-videos-title" className="hx-h2">
                Watch, Learn and <em>Apply.</em>
              </h2>
            </div>
            <div className="rx-videos-tools">
              <Link className="hx-btn hx-btn-ghost rx-view-all" to="/learning">
                View All Videos <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <div className="hx-carousel-nav">
                <button type="button" aria-label="Previous videos" onClick={() => scrollVideos(-1)}>
                  <ArrowLeft size={16} />
                </button>
                <button type="button" aria-label="Next videos" onClick={() => scrollVideos(1)}>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>

          <div className="rx-video-rail" ref={videoRail} data-reveal>
            {videoSessions.map((video) => (
              <button
                type="button"
                className="rx-video-card"
                key={video.title}
                onClick={() => setActiveVideo(video)}
              >
                <span className="rx-video-thumb">
                  <img
                    src={video.image}
                    alt=""
                    loading="lazy"
                    style={{ objectPosition: video.position }}
                  />
                  <span className="rx-video-shade" aria-hidden="true" />
                  <span className="rx-video-play">
                    <Play size={15} fill="currentColor" aria-hidden="true" />
                  </span>
                  <span className="rx-video-duration">
                    <Clock3 size={10} aria-hidden="true" /> {video.duration}
                  </span>
                </span>
                <span className="rx-video-title">{video.title}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Practical guides & tools */}
      <section className="hx-section rx-guides" id="guides" aria-labelledby="rx-guides-title">
        <div className="page-width rx-guides-grid">
          <div className="rx-guides-copy" data-reveal>
            <p className="hx-eyebrow">Practical Guides &amp; Tools</p>
            <h2 id="rx-guides-title" className="hx-h2">
              Ready-to-Use Resources for <em>Real Results.</em>
            </h2>
            <p className="hx-lede">
              Checklists, frameworks and actionable guides to plan, prepare and perform better.
            </p>
          </div>

          <div className="rx-tool-grid" id="templates" data-reveal>
            {toolResources.map((tool, index) => {
              const ToolIcon = toolIcons[index] ?? ClipboardCheck;
              return (
                <button
                  type="button"
                  className="rx-tool"
                  key={tool.title}
                  onClick={() => setRequestResource(tool.title)}
                >
                  <span className="rx-tool-icon">
                    <ToolIcon size={20} aria-hidden="true" />
                  </span>
                  <b>{tool.title}</b>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="rx-cta-section page-width" aria-labelledby="rx-cta-title">
        <div className="rx-cta" data-reveal>
          <div className="rx-cta-scene" aria-hidden="true">
            <span className="rx-cta-sun" />
            <span className="rx-cta-ridge rx-ridge-back" />
            <span className="rx-cta-ridge rx-ridge-mid" />
            <span className="rx-cta-ridge rx-ridge-front" />
          </div>
          <div className="rx-cta-copy">
            <p className="hx-eyebrow">Continue Your Learning Journey</p>
            <h2 id="rx-cta-title" className="hx-h2">
              Access All Resources and <em>Keep Growing.</em>
            </h2>
            <p className="hx-lede">
              Explore ebooks, audio sessions, videos and practical tools &mdash; all in one place.
            </p>
            <button
              type="button"
              className="hx-btn hx-btn-gold rx-cta-btn"
              onClick={() => setRequestResource(ebookResources[0]?.title ?? null)}
            >
              Explore All Resources <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* How-to dialog */}
      <Dialog open={howToOpen} onOpenChange={setHowToOpen}>
        <DialogContent className="premium-dialog rx-howto-dialog">
          <DialogHeader>
            <span className="dialog-eyebrow">HOW TO USE THIS LIBRARY</span>
            <DialogTitle>One library. Five ways to learn.</DialogTitle>
            <DialogDescription>
              Pick a format, open a resource, and put it to work the same day.
            </DialogDescription>
          </DialogHeader>
          <div className="rx-howto-steps">
            {howToSteps.map((step, index) => {
              const StepIcon = step.icon;
              return (
                <div className="rx-howto-step" key={step.title}>
                  <span className="rx-howto-index">0{index + 1}</span>
                  <span className="rx-howto-icon">
                    <StepIcon size={17} aria-hidden="true" />
                  </span>
                  <div>
                    <b>{step.title}</b>
                    <p>{step.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <a
            className="button button-gold button-large dialog-cta"
            href="#ebooks"
            onClick={() => setHowToOpen(false)}
          >
            Start with the ebooks <ArrowRight size={16} />
          </a>
        </DialogContent>
      </Dialog>

      {/* Resource request dialog */}
      <Dialog
        open={requestResource !== null}
        onOpenChange={(open) => !open && setRequestResource(null)}
      >
        <DialogContent className="premium-dialog rx-request-dialog">
          <DialogHeader>
            <span className="dialog-eyebrow">FREE RESOURCE REQUEST</span>
            <DialogTitle>Get your copy.</DialogTitle>
            <DialogDescription>
              Tell us where to send it and the full resource will reach your inbox.
            </DialogDescription>
          </DialogHeader>
          {requestResource && (
            <LeadForm
              key={requestResource}
              idPrefix="rx-request"
              defaultResource={requestResource}
              compact
            />
          )}
        </DialogContent>
      </Dialog>

      {/* Video session dialog */}
      <Dialog open={activeVideo !== null} onOpenChange={(open) => !open && setActiveVideo(null)}>
        <DialogContent className="premium-dialog rx-video-dialog">
          {activeVideo && (
            <>
              <DialogHeader>
                <span className="dialog-eyebrow">VIDEO SESSION · {activeVideo.duration}</span>
                <DialogTitle>{activeVideo.title}</DialogTitle>
                <DialogDescription>{activeVideo.summary}</DialogDescription>
              </DialogHeader>
              <div className="dialog-meta">
                {activeVideo.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
                <span>
                  <Clock3 size={13} aria-hidden="true" /> {activeVideo.duration}
                </span>
              </div>
              <div className="dialog-outcomes">
                <h3>What you&rsquo;ll take away</h3>
                {activeVideo.takeaways.map((takeaway) => (
                  <span key={takeaway}>
                    <Check size={14} aria-hidden="true" /> {takeaway}
                  </span>
                ))}
              </div>
              <button
                type="button"
                className="button button-gold button-large dialog-cta"
                onClick={() => {
                  setActiveVideo(null);
                  openBooking();
                }}
              >
                Book a live session <ArrowUpRight size={16} />
              </button>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
