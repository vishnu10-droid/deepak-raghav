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
  Sparkles,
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
          "Meet Deepak Raghav, Certified Personal Development Coach, Interview Skills Coach, Corporate Trainer and Author with 22+ years of experience.",
      },
      { property: "og:title", content: "About Deepak Raghav | Inspire 10x" },
      {
        property: "og:description",
        content:
          "Practical personal development, interview skills and professional training shaped by 22+ years of experience.",
      },
      { property: "og:image", content: photos.about },
    ],
  }),
  component: AboutPage,
});

const impactStats = [
  { icon: Award, value: 22, suffix: "+", label: "Years of experience" },
  { icon: Building2, value: 100, suffix: "+", label: "Corporate organizations" },
  { icon: UsersRound, value: 10, suffix: "", label: "Years with Frankfinn Institute" },
  { icon: Star, value: 15, suffix: "+", label: "Years of international programs" },
];

const storyPoints = [
  "Build personality, confidence and self-clarity",
  "Master interviews with structured, practical techniques",
  "Improve communication, presentation and body language",
  "Strengthen mindset and emotional intelligence",
  "Develop professional behaviour and interpersonal effectiveness",
  "Create meaningful, sustainable behavioural change",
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
    text: "Build clarity, confidence and effective body language for presentations and everyday communication.",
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
    text: "Professional behaviour, interpersonal effectiveness and readiness for customer-focused, global workplaces.",
  },
];

const purposePoints = [
  "Professional training programs",
  "Personal development programs",
  "Interview skills programs",
  "Ebooks and audiobooks",
  "Video learning programs",
  "Articles and blogs",
  "Free learning resources",
  "Practical tools for personal and professional growth",
];

const audiencePoints = [
  "Students preparing for career success",
  "Professionals seeking greater confidence and growth",
  "Organizations looking for impactful training and development",
  "Individuals committed to personal transformation and lifelong learning",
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
            <span className="eyebrow-line" /> MEET DEEPAK RAGHAV
          </div>
          <h1 id="about-hero-title">
            Helping people turn potential into <em>performance.</em>
          </h1>
          <p className="about-hero-lede">
            Deepak is a Certified Personal Development Coach, Interview Skills Coach, Corporate
            Trainer and Author with over 22 years of experience helping students, professionals and
            organizations transform potential into performance.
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
            Experience shaped by people, practice <em>and perspective.</em>
          </h2>
          <p>
            Over more than 22 years, Deepak has worked with over 100 organisations and thousands of
            students and professionals. He helps people overcome hesitation, strengthen self-belief,
            communicate with confidence and achieve meaningful personal and professional outcomes.
            His work focuses on communication, confidence, interview mastery, emotional
            intelligence, professional behaviour and personal development. His decade-long
            association with Frankfinn Institute of Air Hostess Training strengthened his expertise
            in grooming people for demanding, customer-focused and globally competitive work
            environments.
          </p>
          <p>
            For over 15 years, he has travelled across multiple countries to conduct and participate
            in leadership, training and professional development programs. These experiences have
            enriched his understanding of human behaviour, performance psychology, communication and
            global professional expectations, and shaped practical frameworks that connect learning
            with real-life application.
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
            “Lasting growth comes from the right understanding, practising the right skills and
            gradually transforming behaviour—not motivation alone.”
          </p>
          <cite>— Deepak Raghav</cite>
        </blockquote>
      </section>

      {/* 5. Expertise */}
      <section className="about-expertise page-width" aria-labelledby="about-expertise-title">
        <div className="about-expertise-head" data-gsap-reveal>
          <div>
            <div className="eyebrow">
              <span className="eyebrow-line" /> HIS APPROACH
            </div>
            <h2 id="about-expertise-title">
              Practical skills for <em>lasting transformation.</em>
            </h2>
            <p>
              Deepak goes beyond motivation alone. His programs combine psychology, practical
              experience and actionable strategies to help people build understanding, practise
              skills and gradually transform behaviour. Learning is designed to travel beyond a
              classroom, book or session into careers, relationships and everyday life.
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
        <div className="about-purpose-top">
          <div className="about-purpose-copy" data-gsap-reveal>
            <div className="eyebrow">
              <span className="eyebrow-line" /> A LIFELONG LEARNER AND MENTOR
            </div>
            <h2 id="about-purpose-title">
              Curiosity, growth and <em>human transformation.</em>
            </h2>
            <p>
              Deepak is a lifelong learner with a deep interest in human behaviour, communication
              science, personal growth, relationships, emotional intelligence and mindfulness. His
              greatest fulfilment comes from witnessing transformation: hesitation turning into
              confidence, confusion into clarity, and people beginning to believe in their
              potential.
            </p>
            <p>
              He is also the Founder of Life Skills Dynamics, a not-for-profit initiative dedicated
              to helping people achieve personal and professional success with purpose, confidence
              and clarity. Through DeepakRaghav.com, he makes practical learning accessible to
              anyone who genuinely wants to grow.
            </p>
            <blockquote className="about-purpose-quote">
              “For Deepak, mentoring young minds and guiding professionals is not simply a
              profession. It is his purpose.”
            </blockquote>
          </div>
          <figure className="about-purpose-image" data-gsap-reveal>
            <img
              src={photos.transformation}
              alt="Deepak Raghav with students after a training session"
              loading="lazy"
              decoding="async"
            />
            <figcaption>TRANSFORMATION IN ACTION · DEEPAK RAGHAV</figcaption>
          </figure>
        </div>
        <div className="about-purpose-panel" data-gsap-reveal>
          <div className="about-purpose-connect">
            <h3>DEEPAK WOULD BE GLAD TO SUPPORT</h3>
            <ul className="about-audience-chips">
              {audiencePoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
          <div className="about-purpose-resources">
            <h3>PROGRAMS &amp; RESOURCES</h3>
            <ul className="about-purpose-list">
              {purposePoints.map((point) => (
                <li key={point}>
                  <Check size={16} /> {point}
                </li>
              ))}
            </ul>
          </div>
          <Sparkles className="about-purpose-sparkle" size={40} aria-hidden="true" />
        </div>
      </section>

      <ClosingCta
        eyebrow="LEARN, GROW AND TRANSFORM"
        title={
          <>
            Your potential deserves <em>the right direction.</em>
          </>
        }
        text="Your potential deserves more than motivation. Get the right direction, skills and confidence to put it into action. Join Deepak Raghav’s Telegram community for learning resources, insights and updates."
        showSeal={false}
      />
    </div>
  );
}
