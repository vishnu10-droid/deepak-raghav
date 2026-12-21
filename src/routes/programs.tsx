import { useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Brain,
  BriefcaseBusiness,
  Building2,
  Check,
  Clock3,
  Handshake,
  Settings2,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Trophy,
  UsersRound,
} from "lucide-react";

import { useBooking } from "@/components/site/booking-context";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ClosingCta } from "@/components/site/page-parts";
import { programGalleryImages } from "@/lib/program-gallery";
import { useGsapReveal } from "@/lib/use-gsap-reveal";
import { photos, programs, type Program } from "@/lib/site-data";

export const Route = createFileRoute("/programs")({
  head: () => ({
    meta: [
      { title: "Programs & Masterclasses | Deepak Raghav" },
      {
        name: "description",
        content:
          "Training programs for interview mastery, leadership, communication, personal development, confidence and emotional intelligence with Deepak Raghav.",
      },
      { property: "og:title", content: "Programs & Masterclasses | Deepak Raghav" },
      {
        property: "og:description",
        content:
          "Practical coaching for interviews, leadership, communication, personal development and confidence.",
      },
    ],
  }),
  component: ProgramsPage,
});

const impactStats = [
  { icon: Award, value: 22, suffix: "+", label: "Years of experience" },
  { icon: Building2, value: 100, suffix: "+", label: "Corporate organizations" },
  { icon: UsersRound, value: 50, suffix: "K+", label: "Learners impacted" },
  { icon: Star, value: 98, suffix: "%", label: "Interview success rate" },
];

const programBadges = [
  "Interview focus",
  "Leadership",
  "Communication",
  "1-on-1 private",
  "Confidence",
  "Emotional intelligence",
];

const programCoverImages = [
  { src: photos.training, position: "center 32%" },
  // Wide group photo from the program gallery - its aspect ratio matches the card box,
  // so it is shown almost completely without cropping.
  { src: programGalleryImages[11], position: "center 50%" },
  { src: photos.about, position: "center 16%" },
  ...programGalleryImages.slice(3, 6).map((src) => ({ src, position: "center 40%" })),
];

const approachSteps = [
  {
    icon: Target,
    title: "Understand",
    text: "Identify your goals, challenges and current level.",
  },
  {
    icon: BookOpen,
    title: "Learn",
    text: "Gain practical strategies, tools and techniques.",
  },
  {
    icon: Settings2,
    title: "Practice",
    text: "Apply what you learn with real-world exercises.",
  },
  {
    icon: Trophy,
    title: "Achieve",
    text: "Build confidence, perform better and reach your goals.",
  },
];

const programBenefits = [
  { icon: Target, label: "Higher Confidence" },
  { icon: UsersRound, label: "Better Communication" },
  { icon: BriefcaseBusiness, label: "Interview Readiness" },
  { icon: TrendingUp, label: "Career Growth" },
  { icon: Brain, label: "Positive Mindset" },
  { icon: Handshake, label: "Professional Behaviour" },
];

function ProgramsPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const { openBooking } = useBooking();
  const [selected, setSelected] = useState<Program | null>(null);
  useGsapReveal(pageRef);

  return (
    <div className="programs-page" ref={pageRef}>
      {/* Hero */}
      <section className="about-hero page-width" aria-labelledby="programs-hero-title">
        <div className="about-hero-copy" data-gsap-hero>
          <div className="eyebrow">
            <span className="eyebrow-line" /> TRAINING PROGRAMS
          </div>
          <h1 id="programs-hero-title">
            Practical Programs for Confidence, Interviews and <em>Career Growth.</em>
          </h1>
          <p className="about-hero-lede">
            Structured, real-world training programs designed to build the skills, mindset and
            confidence you need to succeed in interviews, careers and life.
          </p>
          <div className="about-hero-actions">
            <a className="button button-gold" href="#signature">
              Explore programs <ArrowRight size={15} />
            </a>
            <button className="button button-glass" onClick={() => openBooking()}>
              Book a conversation <ArrowUpRight size={15} />
            </button>
          </div>
        </div>
        <div className="about-hero-portrait">
          <span className="about-hero-ring" aria-hidden="true" />
          <img
            src={photos.hero}
            alt="Deepak Raghav, corporate trainer and career mentor"
            fetchPriority="high"
            decoding="async"
            data-gsap-clip
          />
          <div className="about-hero-badge" aria-label="22+ years of experience">
            <span>
              22<small>+</small>
            </span>
            <span>
              Years of
              <br />
              Experience
            </span>
          </div>
          <span className="about-hero-signature" aria-hidden="true">
            Deepak Raghav
          </span>
        </div>
      </section>

      {/* Impact statistics */}
      <section className="about-stats page-width" aria-label="Training impact statistics">
        {impactStats.map((stat) => {
          const StatIcon = stat.icon;
          return (
            <div className="about-stat" key={stat.label}>
              <span className="about-stat-icon">
                <StatIcon size={19} />
              </span>
              <span className="about-stat-copy">
                <span className="about-stat-value">
                  <span data-counter={stat.value}>{stat.value}</span>
                  {stat.suffix}
                </span>
                <span className="about-stat-label">{stat.label}</span>
              </span>
            </div>
          );
        })}
      </section>

      {/* Signature programs */}
      <section
        className="signature-section page-width"
        id="signature"
        aria-labelledby="signature-title"
      >
        <div className="signature-head" data-gsap-reveal>
          <div className="eyebrow">
            <span className="eyebrow-line" /> OUR TRAINING PROGRAMS
          </div>
          <h2 id="signature-title">
            Explore My <em>Signature Programs</em>
          </h2>
          <p>
            Choose from focused, impact-driven programs to build confidence, master interviews and
            unlock your full potential.
          </p>
        </div>

        <div className="signature-grid" data-gsap-stagger>
          {programs.map((program, index) => {
            const ProgramIcon = program.icon;
            const image = programCoverImages[index];
            const badge = programBadges[index];
            if (!image || !badge) {
              throw new Error(`Missing card content for program "${program.slug}".`);
            }
            return (
              <article className="signature-card" key={program.slug}>
                <div className="signature-media">
                  <img
                    className="signature-media-main"
                    src={image.src}
                    style={{ objectPosition: image.position }}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="signature-badge">{badge}</span>
                  <span className="signature-icon">
                    <ProgramIcon size={19} />
                  </span>
                </div>
                <div className="signature-body">
                  <h3>{program.title}</h3>
                  <p>{program.description}</p>
                  <div className="signature-meta">
                    <span>
                      <Clock3 size={13} /> {program.duration}
                    </span>
                    <span>
                      <UsersRound size={13} /> {program.level}
                    </span>
                  </div>
                  <button
                    className="signature-link"
                    type="button"
                    onClick={() => setSelected(program)}
                  >
                    View program <ArrowRight size={14} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Training and event photo gallery */}
      <section
        className="program-gallery-section page-width"
        aria-labelledby="program-gallery-title"
      >
        <div className="signature-head" data-gsap-reveal>
          <div className="eyebrow">
            <span className="eyebrow-line" /> PROGRAM MOMENTS
          </div>
          <h2 id="program-gallery-title">
            Learning <em>in Action</em>
          </h2>
          <p>Highlights from Deepak’s training programs, events and learning sessions.</p>
        </div>
        <div className="program-gallery-grid">
          {programGalleryImages.map((image, index) => (
            <figure className="program-gallery-card" key={image}>
              <div className="program-gallery-media" style={{ backgroundImage: `url("${image}")` }}>
                <img
                  src={image}
                  alt={`Program gallery photo ${index + 1}`}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </figure>
          ))}
        </div>
      </section>

      {/* Training approach */}
      <section className="approach-section page-width" aria-labelledby="approach-title">
        <div className="approach-band" data-gsap-reveal>
          <div className="approach-intro">
            <div className="eyebrow">
              <span className="eyebrow-line" /> MY TRAINING APPROACH
            </div>
            <h2 id="approach-title">
              A Simple, Practical &amp; <em>Result-Driven Process</em>
            </h2>
            <p>A structured learning journey that turns knowledge into real-world results.</p>
          </div>
          <div className="approach-steps">
            {approachSteps.map((step) => {
              const StepIcon = step.icon;
              return (
                <div className="approach-step" key={step.title}>
                  <span className="approach-step-icon">
                    <StepIcon size={19} />
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Program benefits */}
      <section className="benefits-section page-width" aria-labelledby="benefits-title">
        <div className="benefits-head" data-gsap-reveal>
          <div>
            <div className="eyebrow">
              <span className="eyebrow-line" /> PROGRAM BENEFITS
            </div>
            <h2 id="benefits-title">
              What You’ll <em>Gain</em>
            </h2>
          </div>
          <p>
            More than just learning — it’s a complete transformation in your confidence, skills and
            career readiness.
          </p>
        </div>
        <div className="benefits-grid" data-gsap-stagger>
          {programBenefits.map((benefit) => {
            const BenefitIcon = benefit.icon;
            return (
              <div className="benefit-tile" key={benefit.label}>
                <span className="benefit-icon">
                  <BenefitIcon size={19} />
                </span>
                <span>{benefit.label}</span>
              </div>
            );
          })}
        </div>
      </section>

      <ClosingCta
        eyebrow="READY TO BEGIN?"
        title={
          <>
            Take the Next Step Towards a <em>More Confident You.</em>
          </>
        }
        text="Join a program or ask for a personalized recommendation. We’ll help you choose the format that fits your next move."
      />

      <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="premium-dialog">
          {selected && (
            <>
              <DialogHeader>
                <span className="dialog-eyebrow">INSPIRE 10× PROGRAM</span>
                <DialogTitle>{selected.title}</DialogTitle>
                <DialogDescription>{selected.longDescription}</DialogDescription>
              </DialogHeader>
              <div className="dialog-meta">
                <span>
                  <Clock3 size={15} /> {selected.duration}
                </span>
                <span>
                  <UsersRound size={15} /> {selected.level}
                </span>
                <span>
                  <Sparkles size={15} /> {selected.format}
                </span>
              </div>
              <div className="dialog-outcomes">
                <h3>What you’ll work on</h3>
                {selected.outcomes.map((outcome) => (
                  <span key={outcome}>
                    <Check size={15} />
                    {outcome}
                  </span>
                ))}
              </div>
              <div className="dialog-outcomes">
                <h3>Ideal for</h3>
                {selected.idealFor.map((item) => (
                  <span key={item}>
                    <Check size={15} />
                    {item}
                  </span>
                ))}
              </div>
              <button
                type="button"
                className="button button-gold button-large dialog-cta"
                onClick={() => {
                  const title = selected.title;
                  setSelected(null);
                  openBooking(title);
                }}
              >
                Inquire about this program <ArrowRight size={16} />
              </button>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
