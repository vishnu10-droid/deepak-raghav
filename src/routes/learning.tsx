import { useRef, useState, type ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Clock3,
  Headphones,
  LibraryBig,
  Play,
  PlayCircle,
  UsersRound,
  type LucideIcon,
} from "lucide-react";

import { useBooking } from "@/components/site/booking-context";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { learningFormats, learningSessions, type LearningSession } from "@/lib/learning-content";
import { photos, telegramUrl } from "@/lib/site-data";

export const Route = createFileRoute("/learning")({
  head: () => ({
    meta: [
      { title: "Learning Center | Deepak Raghav" },
      {
        name: "description",
        content:
          "Video sessions, audio programs and practical guides to build interview confidence, communication and leadership with Deepak Raghav.",
      },
      { property: "og:title", content: "Learning Center | Deepak Raghav" },
      {
        property: "og:description",
        content: "Learn, practise and grow with real-world insights, in the format that suits you.",
      },
    ],
  }),
  component: LearningPage,
});

type QuickLink = { label: string; icon: LucideIcon } & (
  { href: string; to?: never } | { to: "/resources"; href?: never }
);

const quickLinks: QuickLink[] = [
  { label: "Audio Learning", href: "#audio-series", icon: Headphones },
  { label: "Video Learning", href: "#sessions", icon: PlayCircle },
  { label: "Ebooks", href: "#learning-formats", icon: BookOpen },
  { label: "Resource Guides", to: "/resources", icon: LibraryBig },
];

const learningStats = [
  { icon: UsersRound, value: "50K+", label: "Learners Benefited" },
  { icon: PlayCircle, value: "100+", label: "Video Sessions" },
  { icon: Headphones, value: "30+", label: "Audio Programs" },
  { icon: BookOpen, value: "10+", label: "Learning Resources" },
];

function LearningLink({
  className,
  children,
  href,
  to,
}: {
  className?: string;
  children: ReactNode;
  href?: string | undefined;
  to?: "/resources" | undefined;
}) {
  if (to) {
    return (
      <Link className={className} to={to}>
        {children}
      </Link>
    );
  }
  return (
    <a className={className} href={href}>
      {children}
    </a>
  );
}

function LearningPage() {
  const { openBooking } = useBooking();
  const sessionRail = useRef<HTMLDivElement>(null);
  const [activeSession, setActiveSession] = useState<LearningSession | null>(null);

  const scrollSessions = (direction: number) => {
    sessionRail.current?.scrollBy({ left: direction * 300, behavior: "smooth" });
  };

  return (
    <div className="learning-page">
      {/* Hero */}
      <section className="hx-hero learning-hero" aria-labelledby="learning-hero-title">
        <div className="hx-hero-glow" aria-hidden="true" />
        <div className="hx-hero-grid page-width">
          <div className="hx-hero-copy">
            <nav className="learning-crumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>Learning</span>
            </nav>
            <p className="hx-eyebrow">
              Learning Center <span>|</span> Deepak Raghav
            </p>
            <h1 id="learning-hero-title" className="hx-hero-title">
              Learn, Practice &amp; Grow with <em>Real-World Insights.</em>
            </h1>
            <p className="hx-hero-lede">
              A curated library of video sessions, audio learning and practical resources to build
              confidence, communication and career success.
            </p>
            <div className="hx-hero-actions">
              <a className="hx-btn hx-btn-gold" href="#learning-formats">
                Explore Learning <ArrowRight size={15} aria-hidden="true" />
              </a>
              <Link className="hx-btn hx-btn-ghost" to="/framework">
                <Play size={13} aria-hidden="true" /> How It Works (1 min)
              </Link>
            </div>
          </div>

          <div className="hx-hero-visual learning-hero-visual">
            <div className="hx-portrait-ring" aria-hidden="true" />
            <div className="hx-portrait">
              <img
                src={photos.hero}
                alt="Deepak Raghav, career coach and corporate trainer"
                fetchPriority="high"
                decoding="async"
              />
            </div>
            <div className="learning-quicklinks" aria-label="Learning shortcuts">
              {quickLinks.map((link) => {
                const QuickIcon = link.icon;
                return (
                  <LearningLink
                    key={link.label}
                    className="learning-quicklink"
                    href={link.href}
                    to={link.to}
                  >
                    <QuickIcon size={14} aria-hidden="true" />
                    {link.label}
                  </LearningLink>
                );
              })}
            </div>
            <span className="hx-signature" aria-hidden="true">
              Deepak Raghav
            </span>
          </div>
        </div>

        <div className="hx-stats page-width" data-reveal>
          {learningStats.map((stat) => {
            const StatIcon = stat.icon;
            return (
              <div className="hx-stat" key={stat.label}>
                <span className="hx-stat-icon">
                  <StatIcon size={18} aria-hidden="true" />
                </span>
                <span>
                  <b>{stat.value}</b>
                  <small>{stat.label}</small>
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Formats */}
      <section
        className="hx-section learning-formats"
        id="learning-formats"
        aria-labelledby="learning-formats-title"
      >
        <div className="page-width">
          <div className="signature-head" data-reveal>
            <p className="hx-eyebrow">Explore Learning</p>
            <h2 id="learning-formats-title" className="hx-h2">
              Choose Your <em>Learning Format</em>
            </h2>
            <p>
              Learn in the way that suits you best. Watch, listen or read &mdash; and keep growing.
            </p>
          </div>

          <div className="learning-format-grid">
            {learningFormats.map((format) => {
              const FormatIcon = format.icon;
              return (
                <article
                  className={`learning-format-card learning-format-${format.tone}`}
                  key={format.title}
                  data-reveal
                >
                  <div className="learning-format-art">
                    <span className="learning-format-index">{format.index}</span>
                    <span className="learning-format-icon">
                      <FormatIcon size={26} aria-hidden="true" />
                    </span>
                    <span className="learning-format-rings" aria-hidden="true" />
                  </div>
                  <div className="learning-format-body">
                    <h3>{format.title}</h3>
                    <p>{format.text}</p>
                    <LearningLink
                      className="learning-format-link"
                      href={format.href}
                      to={format.to}
                    >
                      {format.linkLabel} <ArrowRight size={14} aria-hidden="true" />
                    </LearningLink>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Popular sessions */}
      <section
        className="hx-section learning-sessions"
        id="sessions"
        aria-labelledby="learning-sessions-title"
      >
        <div className="page-width">
          <div className="learning-sessions-head" data-reveal>
            <div>
              <p className="hx-eyebrow">Featured Learning</p>
              <h2 id="learning-sessions-title" className="hx-h2">
                Popular <em>Learning Sessions</em>
              </h2>
            </div>
            <div className="learning-sessions-tools">
              <Link className="hx-btn hx-btn-ghost learning-view-all" to="/resources">
                View All Resources <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <div className="hx-carousel-nav">
                <button
                  type="button"
                  aria-label="Previous sessions"
                  onClick={() => scrollSessions(-1)}
                >
                  <ArrowLeft size={16} />
                </button>
                <button type="button" aria-label="Next sessions" onClick={() => scrollSessions(1)}>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>

          <div className="learning-session-rail" ref={sessionRail} data-reveal>
            {learningSessions.map((session) => {
              const SessionIcon = session.icon;
              return (
                <button
                  type="button"
                  className={`learning-session-card learning-session-${session.tone}`}
                  key={session.title}
                  onClick={() => setActiveSession(session)}
                >
                  <span className="learning-session-thumb">
                    <SessionIcon
                      className="learning-session-watermark"
                      size={92}
                      aria-hidden="true"
                    />
                    <span className="learning-session-play">
                      <Play size={15} fill="currentColor" aria-hidden="true" />
                    </span>
                    <span className="learning-session-duration">
                      <Clock3 size={11} aria-hidden="true" /> {session.duration}
                    </span>
                  </span>
                  <span className="learning-session-body">
                    <span className="learning-session-title">{session.title}</span>
                    <span className="learning-session-tags">
                      {session.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Audio series */}
      <section
        className="hx-section learning-audio"
        id="audio-series"
        aria-labelledby="learning-audio-title"
      >
        <div className="page-width">
          <div className="learning-audio-band" data-reveal>
            <div className="learning-audio-art" aria-hidden="true">
              <span className="learning-audio-orbit" />
              <span className="learning-audio-disc">
                <Headphones size={42} />
              </span>
              <span className="learning-audio-bars">
                {Array.from({ length: 9 }).map((_, index) => (
                  <span key={index} />
                ))}
              </span>
            </div>
            <div className="learning-audio-copy">
              <p className="hx-eyebrow">Audio Series</p>
              <h2 id="learning-audio-title" className="hx-h2">
                Daily Learning <em>on the Go</em>
              </h2>
              <p className="hx-lede">
                Short, focused audio sessions for continuous personal and professional growth.
                Listen between meetings, on a walk or on the way to the room that matters.
              </p>
              <div className="learning-audio-actions">
                <a
                  className="hx-btn hx-btn-gold"
                  href={telegramUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Headphones size={15} aria-hidden="true" /> Listen Now
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
                <span className="learning-audio-note">New drops in the Telegram community</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Keep learning */}
      <section className="page-width learning-cta-section" aria-labelledby="learning-cta-title">
        <div className="learning-cta" data-reveal>
          <div className="learning-cta-media">
            <img src={photos.training} alt="" loading="lazy" />
            <span>Keep Learning</span>
          </div>
          <div className="learning-cta-copy">
            <p className="hx-eyebrow">Keep Learning</p>
            <h2 id="learning-cta-title" className="hx-h2">
              Make Learning a Part of Your <em>Growth Journey.</em>
            </h2>
            <p className="hx-lede">
              Access practical content, expert insights and proven strategies anytime, anywhere.
              Start with the format that fits your day.
            </p>
            <div className="learning-cta-actions">
              <button type="button" className="hx-btn hx-btn-gold" onClick={() => openBooking()}>
                Start Learning Now <ArrowUpRight size={15} aria-hidden="true" />
              </button>
              <a
                className="hx-btn hx-btn-ghost"
                href={telegramUrl}
                target="_blank"
                rel="noreferrer"
              >
                <UsersRound size={15} aria-hidden="true" /> Join My Community
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Session dialog */}
      <Dialog
        open={activeSession !== null}
        onOpenChange={(open) => !open && setActiveSession(null)}
      >
        <DialogContent className="premium-dialog learning-session-dialog">
          {activeSession && (
            <>
              <DialogHeader>
                <span className="dialog-eyebrow">
                  LEARNING SESSION &middot; {activeSession.duration}
                </span>
                <DialogTitle>{activeSession.title}</DialogTitle>
                <DialogDescription>{activeSession.summary}</DialogDescription>
              </DialogHeader>
              <div className="dialog-meta">
                {activeSession.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
                <span>
                  <Clock3 size={13} aria-hidden="true" /> {activeSession.duration}
                </span>
              </div>
              <div className="dialog-outcomes">
                <h3>What you&rsquo;ll take away</h3>
                {activeSession.takeaways.map((takeaway) => (
                  <span key={takeaway}>
                    <Check size={14} aria-hidden="true" /> {takeaway}
                  </span>
                ))}
              </div>
              <button
                type="button"
                className="button button-gold button-large dialog-cta"
                onClick={() => {
                  setActiveSession(null);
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
