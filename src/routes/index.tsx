import { useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BriefcaseBusiness,
  Clock3,
  Globe2,
  Lightbulb,
  MessageCircle,
  Mic,
  Play,
  Presentation,
  Quote,
  Rocket,
  Settings2,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  UserCheck,
  UsersRound,
} from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useBooking } from "@/components/site/booking-context";
import { learningFormats, learningSessions } from "@/lib/learning-content";
import { faqs, photos } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Deepak Raghav | Career Coach & Trainer" },
      {
        name: "description",
        content:
          "Elevate your career with 10× leadership, confidence and interview mastery. Practical coaching for students, professionals and organizations by Deepak Raghav.",
      },
      { property: "og:title", content: "Deepak Raghav | Career Coach & Trainer" },
      {
        property: "og:description",
        content: "Elevate your career with 10× leadership, confidence and interview mastery.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: photos.hero },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: photos.hero },
    ],
  }),
  component: HomePage,
});

const heroBadges = [
  { icon: Sparkles, label: "Personality Development" },
  { icon: Mic, label: "Interview Mastery" },
  { icon: BriefcaseBusiness, label: "Corporate Training" },
  { icon: TrendingUp, label: "Leadership Growth" },
];

const heroStats = [
  { icon: Award, value: "22+", label: "Years of Experience" },
  { icon: Presentation, value: "100+", label: "Corporate Programs" },
  { icon: UsersRound, value: "50K+", label: "Learners Impacted" },
  { icon: Star, value: "98%", label: "Satisfaction Rate" },
];

const aboutFeatures = [
  { icon: Target, label: "Practical Strategies" },
  { icon: Globe2, label: "Real-world Application" },
  { icon: UserCheck, label: "Personalized Guidance" },
  { icon: TrendingUp, label: "Lasting Transformation" },
];

const trainingPrograms = [
  {
    title: "Interview Mastery Code",
    text: "A practical system to prepare, perform and succeed in interviews.",
    image: photos.training,
    position: "center 28%",
  },
  {
    title: "Turn Interview Anxiety Into Job Offers",
    text: "Overcome fear, build confidence and present your best self.",
    image: photos.about,
    position: "center 18%",
  },
  {
    title: "Personal Development (Audio Learning)",
    text: "Short, powerful audio sessions for daily growth and a positive mindset.",
    image: photos.hero,
    position: "center 12%",
  },
  {
    title: "Corporate & Leadership Training",
    text: "Result-oriented training for teams, professionals and organizations.",
    image: photos.training,
    position: "center 72%",
  },
];

const approachSteps = [
  { icon: Lightbulb, title: "Understand", text: "Identify your goals, challenges and potential." },
  { icon: Settings2, title: "Build", text: "Develop the right skills and mindset." },
  { icon: Target, title: "Practice", text: "Apply, refine and gain real confidence." },
  {
    icon: Rocket,
    title: "Transform",
    text: "Achieve lasting personal and professional growth.",
  },
];

const testimonials = [
  {
    quote:
      "The interview strategies and confidence techniques truly worked for me. I was able to crack my interview with a top company.",
    name: "Rohit Sharma",
    role: "Software Engineer",
    initials: "RS",
  },
  {
    quote:
      "Deepak changed how I show up in meetings. I speak with structure now, and my team actually listens.",
    name: "Priya Nair",
    role: "Product Manager",
    initials: "PN",
  },
  {
    quote:
      "The corporate workshop was practical from the first minute. Our managers left with habits they still use every week.",
    name: "Arjun Mehta",
    role: "HR Lead, Enterprise Team",
    initials: "AM",
  },
];

const learnerAvatars = ["A", "R", "S", "M"];

function HomePage() {
  const { openBooking } = useBooking();
  const programRail = useRef<HTMLDivElement>(null);
  const [storyIndex, setStoryIndex] = useState(0);
  const story = testimonials[storyIndex] ?? testimonials[0]!;

  const scrollPrograms = (direction: number) => {
    programRail.current?.scrollBy({ left: direction * 320, behavior: "smooth" });
  };

  const cycleStory = (direction: number) => {
    setStoryIndex((current) => (current + direction + testimonials.length) % testimonials.length);
  };

  return (
    <>
      {/* Hero */}
      <section className="hx-hero" aria-labelledby="hx-hero-title">
        <div className="hx-hero-glow" aria-hidden="true" />
        <div className="hx-hero-grid page-width">
          <div className="hx-hero-copy">
            <p className="hx-eyebrow">
              Personality <span>|</span> Interview <span>|</span> Leadership
            </p>
            <h1 id="hx-hero-title" className="hx-hero-title">
              Elevate Your Career
              <br className="hx-title-break" />
              with 10× Leadership,
              <br className="hx-title-break" />
              Confidence &amp;
              <br className="hx-title-break" />
              <em>Interview Mastery.</em>
            </h1>
            <p className="hx-hero-lede">
              Practical coaching for the moments that move your career—interviews, leadership
              transitions and the conversations that shape what comes next.
            </p>
            <div className="hx-hero-actions">
              <button type="button" className="hx-btn hx-btn-gold" onClick={() => openBooking()}>
                Book a Strategy Session
                <ArrowRight size={15} aria-hidden="true" />
              </button>
              <Link className="hx-btn hx-btn-ghost" to="/framework">
                <Play size={13} aria-hidden="true" /> Explore the Framework
              </Link>
            </div>
            <p className="hx-hero-note">
              Looking for a specific skill? <Link to="/programs">Explore all programs</Link>
            </p>
            <div className="hx-proof">
              <span className="hx-avatars" aria-hidden="true">
                {learnerAvatars.map((initial) => (
                  <span className="hx-avatar" key={initial}>
                    {initial}
                  </span>
                ))}
              </span>
              <span className="hx-proof-copy">
                <b>50,000+ learners</b>
                <small>professionals and students mentored</small>
              </span>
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
            <div className="hx-float-stack">
              {heroBadges.map((badge) => {
                const BadgeIcon = badge.icon;
                return (
                  <span className="hx-float-pill" key={badge.label}>
                    <BadgeIcon size={14} aria-hidden="true" />
                    {badge.label}
                  </span>
                );
              })}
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

        <div className="hx-stats page-width" data-reveal>
          {heroStats.map((stat) => {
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

      {/* About */}
      <section className="hx-section" id="about" aria-labelledby="hx-about-title">
        <div className="hx-about page-width">
          <div className="hx-about-media" data-reveal>
            <svg className="hx-scribble" viewBox="0 0 120 44" aria-hidden="true">
              <path
                d="M6 34 C 30 8, 58 4, 86 14 C 100 19, 108 26, 114 34"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path
                d="M14 40 C 32 22, 54 18, 74 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                opacity="0.6"
              />
            </svg>
            <Link
              to="/about"
              className="hx-video-card"
              aria-label="Watch my story on the about page"
            >
              <img src={photos.about} alt="Deepak Raghav speaking with a group" loading="lazy" />
              <span className="hx-video-shade" aria-hidden="true" />
              <span className="hx-video-meta">
                <span className="hx-play">
                  <Play size={16} fill="currentColor" aria-hidden="true" />
                </span>
                <span className="hx-video-label">
                  <b>Watch My Story</b>
                  <small>(2 min)</small>
                </span>
              </span>
            </Link>
          </div>

          <div className="hx-about-copy" data-reveal>
            <p className="hx-eyebrow">About Deepak Raghav</p>
            <h2 id="hx-about-title" className="hx-h2">
              Experience that helps you <em>see what&rsquo;s possible.</em>
            </h2>
            <p className="hx-lede">
              With over 22 years of experience in training and mentoring, I help individuals build
              confidence, master communication, and develop the practical skills needed to succeed
              in interviews, careers and life.
            </p>
            <div className="hx-feature-row">
              {aboutFeatures.map((feature) => {
                const FeatureIcon = feature.icon;
                return (
                  <div className="hx-feature" key={feature.label}>
                    <span className="hx-feature-icon">
                      <FeatureIcon size={17} aria-hidden="true" />
                    </span>
                    <span>{feature.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Training programs */}
      <section className="hx-section" id="programs" aria-labelledby="hx-programs-title">
        <div className="page-width">
          <div className="hx-programs-head" data-reveal>
            <div>
              <p className="hx-eyebrow">Training Programs</p>
              <h2 id="hx-programs-title" className="hx-h2">
                Choose the next level <em>you&rsquo;re ready for.</em>
              </h2>
            </div>
            <div className="hx-carousel-nav">
              <button
                type="button"
                aria-label="Previous programs"
                onClick={() => scrollPrograms(-1)}
              >
                <ArrowLeft size={16} />
              </button>
              <button type="button" aria-label="Next programs" onClick={() => scrollPrograms(1)}>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

          <div className="hx-program-rail" ref={programRail} data-reveal>
            {trainingPrograms.map((program, index) => (
              <Link className="hx-program-card" to="/programs" key={program.title}>
                <img src={program.image} alt="" style={{ objectPosition: program.position }} />
                <span className="hx-program-num" aria-hidden="true">
                  0{index + 1}
                </span>
                <span className="hx-program-body">
                  <span className="hx-program-title">{program.title}</span>
                  <span className="hx-program-text">{program.text}</span>
                </span>
                <span className="hx-program-arrow" aria-hidden="true">
                  <ArrowRight size={15} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="hx-section" id="approach" aria-labelledby="hx-approach-title">
        <div className="hx-approach page-width">
          <div className="hx-approach-copy" data-reveal>
            <p className="hx-eyebrow">My Approach</p>
            <h2 id="hx-approach-title" className="hx-h2">
              Growth isn&rsquo;t a guess.
              <br />
              <em>It&rsquo;s a process.</em>
            </h2>
            <p className="hx-lede">
              A proven approach that combines psychology, real-world experience and actionable
              strategies.
            </p>
            <Link className="hx-btn hx-btn-outline-gold" to="/framework">
              Know My Methodology <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="hx-stepper" data-reveal>
            {approachSteps.map((step) => {
              const StepIcon = step.icon;
              return (
                <div className="hx-step" key={step.title}>
                  <span className="hx-step-icon">
                    <StepIcon size={19} aria-hidden="true" />
                  </span>
                  <b>{step.title}</b>
                  <p>{step.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Explore learning formats */}
      <section className="hx-section learning-formats" id="home-learning-formats">
        <div className="page-width">
          <div className="signature-head" data-reveal>
            <p className="hx-eyebrow">Explore Learning</p>
            <h2 className="hx-h2">
              Choose Your <em>Learning Format</em>
            </h2>
            <p>Learn in the way that suits you best. Watch, listen or read — and keep growing.</p>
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
                    {format.to ? (
                      <Link className="learning-format-link" to={format.to}>
                        {format.linkLabel} <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                    ) : (
                      <Link
                        className="learning-format-link"
                        to="/learning"
                        hash={format.href.slice(1)}
                      >
                        {format.linkLabel} <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured learning */}
      <section
        className="hx-section learning-sessions"
        id="featured-learning"
        aria-labelledby="featured-learning-title"
      >
        <div className="page-width">
          <div className="learning-sessions-head" data-reveal>
            <div>
              <p className="hx-eyebrow">Featured Learning</p>
              <h2 id="featured-learning-title" className="hx-h2">
                Popular <em>Learning Sessions</em>
              </h2>
            </div>
            <Link className="hx-btn hx-btn-ghost learning-view-all" to="/learning" hash="sessions">
              View All Sessions <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="learning-session-rail" data-reveal>
            {learningSessions.map((session) => {
              const SessionIcon = session.icon;
              return (
                <Link
                  className={`learning-session-card learning-session-${session.tone}`}
                  to="/learning"
                  hash="sessions"
                  key={session.title}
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
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Learner stories */}
      <section className="hx-section" id="stories" aria-labelledby="hx-stories-title">
        <div className="hx-stories page-width">
          <div className="hx-stories-copy" data-reveal>
            <p className="hx-eyebrow">Learner Stories</p>
            <h2 id="hx-stories-title" className="hx-h2">
              Trusted at scale.
              <br />
              <em>Personal in every room.</em>
            </h2>
            <p className="hx-lede">
              Real experiences from learners, professionals and organizations.
            </p>
            <div className="hx-carousel-nav">
              <button type="button" aria-label="Previous story" onClick={() => cycleStory(-1)}>
                <ArrowLeft size={16} />
              </button>
              <button type="button" aria-label="Next story" onClick={() => cycleStory(1)}>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

          <div className="hx-stories-stage" data-reveal>
            <article className="hx-quote-card" aria-live="polite">
              <Quote className="hx-quote-mark" size={22} aria-hidden="true" />
              <p>&ldquo;{story.quote}&rdquo;</p>
              <div className="hx-quote-foot">
                <span className="hx-quote-avatar" aria-hidden="true">
                  {story.initials}
                </span>
                <span className="hx-quote-name">
                  <b>{story.name}</b>
                  <small>{story.role}</small>
                </span>
                <span className="hx-stars" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} size={12} fill="currentColor" aria-hidden="true" />
                  ))}
                </span>
              </div>
            </article>
            <div className="hx-story-photo">
              <img src={photos.training} alt="" />
            </div>
            <div className="hx-story-photo">
              <img src={photos.about} alt="" />
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="hx-section" id="faqs" aria-labelledby="hx-faq-title">
        <div className="hx-faq page-width">
          <div className="hx-faq-intro" data-reveal>
            <p className="hx-eyebrow">FAQs</p>
            <h2 id="hx-faq-title" className="hx-h2">
              Clarity before
              <br />
              <em>the first call.</em>
            </h2>
            <p className="hx-lede">
              Quick answers to the most common questions about my training and programs.
            </p>
          </div>

          <Accordion type="single" collapsible className="hx-accordion" data-reveal>
            {[
              { question: "Who can join these training programs?", answer: faqs[7]!.answer },
              { question: "Are the programs online or offline?", answer: faqs[6]!.answer },
              { question: "Do you offer corporate training?", answer: faqs[3]!.answer },
              { question: "How can I get started?", answer: faqs[9]!.answer },
            ].map((item, index) => (
              <AccordionItem value={`home-faq-${index + 1}`} key={item.question}>
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent>{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <aside className="hx-faq-cta" data-reveal>
            <h3>
              Ready to accelerate your career <em>by 10×?</em>
            </h3>
            <p>Take the first step towards a more confident, capable and successful you.</p>
            <div className="hx-faq-cta-actions">
              <button type="button" className="hx-btn hx-btn-dark" onClick={() => openBooking()}>
                Start Your Journey <ArrowRight size={15} aria-hidden="true" />
              </button>
              <Link className="hx-btn hx-btn-ghost-dark" to="/contact">
                <MessageCircle size={14} aria-hidden="true" /> Get in Touch
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
