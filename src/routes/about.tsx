import { useEffect, useRef, type RefObject } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Brain,
  BriefcaseBusiness,
  Building2,
  Check,
  MessageCircle,
  Mic,
  Quote,
  Star,
  TrendingUp,
  UserRound,
  UsersRound,
} from "lucide-react";

import { useBooking } from "@/components/site/booking-context";
import { ClosingCta } from "@/components/site/page-parts";
import { photos } from "@/lib/site-data";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Deepak Raghav | Inspire 10x" },
      {
        name: "description",
        content:
          "Meet Deepak Raghav: corporate trainer, leadership strategist and senior career coach with 22+ years of experience across 100+ organisations.",
      },
      { property: "og:title", content: "About Deepak Raghav | Inspire 10x" },
      {
        property: "og:description",
        content: "22+ years of corporate experience, turned into practical career coaching.",
      },
      { property: "og:image", content: photos.about },
    ],
  }),
  component: AboutPage,
});

const impactStats = [
  { icon: Award, value: 22, suffix: "+", label: "Years of experience" },
  { icon: Building2, value: 100, suffix: "+", label: "Corporate organizations" },
  { icon: UsersRound, value: 50, suffix: "K+", label: "Learners impacted" },
  { icon: Star, value: 98, suffix: "%", label: "Interview success rate" },
];

const storyPoints = [
  "Practical, real-world learning",
  "Focus on confidence and communication",
  "Interview and career success strategies",
  "Behavioural and mindset transformation",
];

const expertiseAreas = [
  {
    icon: UserRound,
    title: "Personality Development",
    text: "Self-awareness, confidence and the habits that shape how you show up.",
  },
  {
    icon: Mic,
    title: "Interview Mastery",
    text: "Story structure, behavioral rounds and the high-stakes conversations that move careers.",
  },
  {
    icon: MessageCircle,
    title: "Communication & Presentation",
    text: "Clear thinking made visible: meetings, presentations and everyday influence.",
  },
  {
    icon: TrendingUp,
    title: "Leadership Development",
    text: "Presence, trust and the people skills that turn managers into leaders.",
  },
  {
    icon: Brain,
    title: "Mindset & Emotional Intelligence",
    text: "Handling pressure, feedback and the internal game behind external growth.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Professional Behaviour",
    text: "The unwritten rules of working well with people, teams and organisations.",
  },
];

const purposePoints = [
  "Build confidence",
  "Enhance employability",
  "Develop life skills",
  "Create lasting change",
];

function useAboutAnimations(pageRef: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const scope = pageRef.current;
    if (!scope) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let context: { revert: () => void } | undefined;
    let removeHovers: (() => void) | undefined;

    void (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      context = gsap.context(() => {
        // Hero: text stagger + portrait reveal + medallion
        gsap.from(".about-hero-copy > *", {
          y: 32,
          autoAlpha: 0,
          duration: 1,
          ease: "power3.out",
          stagger: 0.1,
        });
        gsap.from(".about-hero-portrait img", {
          clipPath: "inset(0 0 100% 0)",
          scale: 1.06,
          duration: 1.4,
          delay: 0.15,
          ease: "power4.out",
        });
        gsap.from(".about-hero-badge", {
          scale: 0.8,
          autoAlpha: 0,
          duration: 0.9,
          delay: 0.7,
          ease: "back.out(1.6)",
        });
        gsap.to(".about-hero-ring", {
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: ".about-hero",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        // Authentic counters, animated from the real rendered values
        gsap.utils.toArray<HTMLElement>("[data-counter]").forEach((counter) => {
          const target = Number(counter.dataset["counter"] ?? 0);
          const state = { value: 0 };
          counter.textContent = "0";
          gsap.to(state, {
            value: target,
            duration: 1.8,
            ease: "power2.out",
            scrollTrigger: { trigger: counter, start: "top 92%", once: true },
            onUpdate: () => {
              counter.textContent = String(Math.round(state.value));
            },
          });
        });

        // Generic section reveals
        gsap.utils.toArray<HTMLElement>("[data-gsap-reveal]").forEach((element) => {
          gsap.from(element, {
            y: 40,
            autoAlpha: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: element, start: "top 86%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-gsap-stagger]").forEach((group) => {
          gsap.from(group.children, {
            y: 28,
            autoAlpha: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.08,
            scrollTrigger: { trigger: group, start: "top 86%", once: true },
          });
        });

        // Cinematic image reveals
        gsap.from(".about-story-photo-main", {
          clipPath: "inset(0 0 100% 0)",
          duration: 1.2,
          ease: "power4.out",
          scrollTrigger: { trigger: ".about-story-media", start: "top 82%", once: true },
        });
        gsap.from(".about-story-photo-float", {
          y: 44,
          autoAlpha: 0,
          duration: 1,
          delay: 0.2,
          ease: "power3.out",
          scrollTrigger: { trigger: ".about-story-media", start: "top 78%", once: true },
        });
        gsap.to(".about-story-arc", {
          y: -36,
          ease: "none",
          scrollTrigger: {
            trigger: ".about-story-media",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });

        // Philosophy background parallax
        gsap.to(".about-philosophy-bg img", {
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: ".about-philosophy",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }, scope);

      // Premium pointer hover on expertise tiles
      const cleanups: Array<() => void> = [];

      // Failsafe: if the animation ticker is stalled (hidden or throttled tab),
      // finish pending entrance tweens so content is never left invisible.
      const frameAtStart = gsap.ticker.frame;
      const failsafe = window.setTimeout(() => {
        if (gsap.ticker.frame - frameAtStart > 5) return;
        gsap.globalTimeline.getChildren().forEach((child) => {
          if (child.progress() === 0) child.progress(1);
        });
      }, 3000);
      cleanups.push(() => window.clearTimeout(failsafe));

      gsap.utils.toArray<HTMLElement>(".expertise-tile").forEach((tile) => {
        const enter = () =>
          gsap.to(tile, { y: -6, scale: 1.015, duration: 0.3, ease: "power2.out" });
        const leave = () => gsap.to(tile, { y: 0, scale: 1, duration: 0.3, ease: "power2.out" });
        tile.addEventListener("pointerenter", enter);
        tile.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          tile.removeEventListener("pointerenter", enter);
          tile.removeEventListener("pointerleave", leave);
        });
      });
      removeHovers = () => cleanups.forEach((cleanup) => cleanup());
    })();

    return () => {
      cancelled = true;
      removeHovers?.();
      context?.revert();
    };
  }, [pageRef]);
}

function AboutPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const { openBooking } = useBooking();
  useAboutAnimations(pageRef);

  return (
    <div className="about-page" ref={pageRef}>
      {/* 1. About hero */}
      <section className="about-hero page-width" aria-labelledby="about-hero-title">
        <div className="about-hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-line" /> ABOUT DEEPAK RAGHAV
          </div>
          <h1 id="about-hero-title">
            A Mentor for <em>Career Confidence</em> and Personal Growth.
          </h1>
          <p className="about-hero-lede">
            Trainer, coach and mentor with 22+ years of experience helping individuals and
            organisations unlock their potential.
          </p>
          <div className="about-hero-actions">
            <a className="button button-gold" href="#story">
              My journey <ArrowRight size={15} />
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

      {/* 2. Impact statistics */}
      <section className="about-stats page-width" aria-label="Impact statistics">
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

      {/* 3. My story */}
      <section className="about-story page-width" id="story" aria-labelledby="about-story-title">
        <div className="about-story-media">
          <span className="about-story-arc" aria-hidden="true" />
          <div className="about-story-photo-main">
            <img
              src={photos.about}
              alt="Deepak Raghav mentoring professionals in person"
              loading="lazy"
              decoding="async"
            />
            <span className="about-media-tag">Mentoring in the room</span>
          </div>
          <div className="about-story-photo-float">
            <img
              src={photos.training}
              alt="Deepak Raghav leading a corporate training session"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
        <div className="about-story-copy" data-gsap-reveal>
          <div className="eyebrow">
            <span className="eyebrow-line" /> MY STORY
          </div>
          <h2 id="about-story-title">
            From real-world experience <em>to real-life transformation.</em>
          </h2>
          <p>
            With a passion for people development, Deepak has spent over two decades training,
            mentoring and guiding students, professionals and organisations. The work blends
            practical corporate experience with psychology, communication and strategies that create
            meaningful, lasting change.
          </p>
          <ul className="about-check-list">
            {storyPoints.map((point) => (
              <li key={point}>
                <Check size={15} /> {point}
              </li>
            ))}
          </ul>
          <Link className="text-link" to="/programs">
            Explore the programs <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      {/* 4. Philosophy */}
      <section className="about-philosophy" aria-label="Coaching philosophy">
        <div className="about-philosophy-bg" aria-hidden="true">
          <img src={photos.training} alt="" loading="lazy" decoding="async" />
        </div>
        <div className="about-philosophy-overlay" aria-hidden="true" />
        <blockquote className="about-philosophy-quote" data-gsap-reveal>
          <Quote size={26} aria-hidden="true" />
          <p>
            “I believe in practical learning that builds confidence, creates opportunities and leads
            to lasting growth.”
          </p>
          <cite>— Deepak Raghav</cite>
        </blockquote>
      </section>

      {/* 5. Expertise */}
      <section className="about-expertise page-width" aria-labelledby="about-expertise-title">
        <div className="about-expertise-head" data-gsap-reveal>
          <div>
            <div className="eyebrow">
              <span className="eyebrow-line" /> MY EXPERTISE
            </div>
            <h2 id="about-expertise-title">
              Areas I <em>focus on.</em>
            </h2>
            <p>
              A holistic approach to personal and professional development that creates real and
              measurable results.
            </p>
          </div>
          <Link className="button button-glass" to="/programs">
            Explore my programs <ArrowRight size={15} />
          </Link>
        </div>
        <div className="expertise-grid" data-gsap-stagger>
          {expertiseAreas.map((area) => {
            const AreaIcon = area.icon;
            return (
              <article className="expertise-tile" key={area.title}>
                <span className="expertise-icon">
                  <AreaIcon size={19} />
                </span>
                <h3>{area.title}</h3>
                <p>{area.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* 6. My purpose */}
      <section className="about-purpose page-width" aria-labelledby="about-purpose-title">
        <div className="about-purpose-copy" data-gsap-reveal>
          <div className="eyebrow">
            <span className="eyebrow-line" /> MY PURPOSE
          </div>
          <h2 id="about-purpose-title">
            Empowering people to become <em>the best version of themselves.</em>
          </h2>
          <p>
            Whether you are a student preparing for your first interview, a professional aiming for
            the next level, or an organisation looking to build a confident and high-performing
            team, the goal is the same: practical guidance that leads to real success.
          </p>
        </div>
        <div className="about-purpose-panel" data-gsap-reveal>
          <div className="about-purpose-image">
            <img
              src={photos.training}
              alt="Deepak Raghav facilitating a corporate learning session"
              loading="lazy"
              decoding="async"
            />
          </div>
          <ul className="about-purpose-list">
            {purposePoints.map((point) => (
              <li key={point}>
                <Check size={16} /> {point}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingCta
        eyebrow="GROW WITH INTENTION"
        title={
          <>
            Your experience is an asset. <em>Let’s make it land.</em>
          </>
        }
      />
    </div>
  );
}
