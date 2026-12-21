import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  Lightbulb,
  MessageCircle,
  Mic,
  Play,
  Presentation,
  Quote,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Trophy,
  UsersRound,
} from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { photos } from "@/lib/site-data";

export const Route = createFileRoute("/impact")({
  head: () => ({
    meta: [
      { title: "Impact & Outcomes | Deepak Raghav" },
      {
        name: "description",
        content:
          "Real people, real growth, lasting impact: 50K+ learners, 100+ training programs, 200+ corporate sessions and 98% learner satisfaction with Deepak Raghav.",
      },
      { property: "og:title", content: "Impact & Outcomes | Deepak Raghav" },
      {
        property: "og:description",
        content: "Stories of confidence, growth and success from learners and organizations.",
      },
      { property: "og:image", content: photos.training },
    ],
  }),
  component: ImpactPage,
});

const impactStats = [
  { icon: UsersRound, value: "50K+", label: "Learners Impacted" },
  { icon: Presentation, value: "100+", label: "Training Programs" },
  { icon: Mic, value: "200+", label: "Corporate Sessions" },
  { icon: Star, value: "98%", label: "Learner Satisfaction" },
];

const learnerStories = [
  {
    title: "From Nervous to Confident",
    initials: "PN",
    name: "Priya Nair",
    role: "Product Manager",
    minutes: "2 min",
    quote:
      "Deepak changed how I show up in meetings. I speak with structure now, and my team actually listens.",
  },
  {
    title: "Cracked My Dream Interview",
    initials: "RS",
    name: "Rohit Sharma",
    role: "Software Engineer",
    minutes: "3 min",
    quote:
      "The interview strategies and confidence techniques truly worked for me. I was able to crack my interview with a top company.",
  },
  {
    title: "Improved My Communication",
    initials: "AM",
    name: "Arjun Mehta",
    role: "HR Lead, Enterprise Team",
    minutes: "2 min",
    quote:
      "The corporate workshop was practical from the first minute. Our managers left with habits they still use every week.",
  },
];

const glanceItems = [
  { icon: BriefcaseBusiness, label: "Career Growth" },
  { icon: Sparkles, label: "Skill Development" },
  { icon: Trophy, label: "Interview Success" },
  { icon: UsersRound, label: "Team Performance" },
  { icon: Building2, label: "Organizational Impact" },
];

const journeySteps = [
  { icon: Lightbulb, title: "Learn", text: "Gain practical knowledge and insights." },
  { icon: Target, title: "Apply", text: "Use proven strategies in real scenarios." },
  { icon: TrendingUp, title: "Improve", text: "Build confidence and measurable skills." },
  { icon: UsersRound, title: "Grow", text: "Achieve personal and professional milestones." },
];

function ImpactPage() {
  const [activeStory, setActiveStory] = useState<number | null>(null);
  const story = activeStory === null ? null : learnerStories[activeStory];

  return (
    <>
      {/* Hero */}
      <section className="hx-hero" aria-labelledby="impact-hero-title">
        <div className="hx-hero-glow" aria-hidden="true" />
        <div className="hx-hero-grid page-width">
          <div className="hx-hero-copy">
            <nav className="hx-impact-crumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>Impact</span>
            </nav>
            <p className="hx-eyebrow">Our Impact</p>
            <h1 id="impact-hero-title" className="hx-hero-title">
              Real People. Real Growth.
              <br className="hx-title-break" />
              <em>Lasting Impact.</em>
            </h1>
            <p className="hx-hero-lede">
              A journey of empowering students, professionals and organizations with the skills,
              confidence and mindset for long-term success.
            </p>
            <div className="hx-hero-actions">
              <a className="hx-btn hx-btn-gold" href="#stories">
                <Play size={13} fill="currentColor" aria-hidden="true" /> See Success Stories
              </a>
              <Link className="hx-btn hx-btn-ghost" to="/framework">
                <Play size={13} aria-hidden="true" /> Our Journey
              </Link>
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
            <div className="hx-exp-seal" aria-label="22 plus years of impact">
              <span>
                <b>22+</b>
                <small>
                  Years of
                  <br />
                  Impact
                </small>
              </span>
            </div>
            <span className="hx-signature" aria-hidden="true">
              Deepak Raghav
            </span>
          </div>
        </div>

        <div className="hx-stats page-width" data-reveal>
          {impactStats.map((stat) => {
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

      {/* Stories */}
      <section className="hx-section" id="stories" aria-labelledby="impact-stories-title">
        <div className="hx-impact-stories page-width">
          <Link
            className="hx-impact-feature"
            to="/about"
            aria-label="Watch my story on the About page"
            data-reveal
          >
            <img
              src={photos.training}
              alt="Deepak Raghav leading a training session"
              loading="lazy"
              decoding="async"
            />
            <span className="hx-impact-feature-shade" aria-hidden="true" />
            <span className="hx-impact-feature-play" aria-hidden="true">
              <Play size={20} fill="currentColor" />
            </span>
            <span className="hx-impact-feature-meta">
              <b>Watch My Story</b>
              <small>Hear from learners and organizations</small>
            </span>
          </Link>

          <div className="hx-impact-stories-copy" data-reveal>
            <p className="hx-eyebrow">The Real Impact</p>
            <h2 className="hx-h2" id="impact-stories-title">
              Stories of Confidence,
              <br />
              <em>Growth and Success.</em>
            </h2>
            <p className="hx-lede">
              Hear from learners and organizations who have experienced real transformation through
              practical training and guidance.
            </p>

            <div className="hx-impact-mini-row">
              {learnerStories.map((item, index) => (
                <button
                  type="button"
                  className="hx-impact-mini"
                  key={item.title}
                  onClick={() => setActiveStory(index)}
                  aria-label={`Read ${item.name}'s story: ${item.title}`}
                >
                  <span className="hx-impact-mini-media" aria-hidden="true">
                    <Quote size={22} />
                    <span className="hx-impact-mini-initials">{item.initials}</span>
                    <span className="hx-impact-mini-play">
                      <Play size={9} fill="currentColor" />
                    </span>
                    <span className="hx-impact-mini-time">{item.minutes}</span>
                  </span>
                  <span className="hx-impact-mini-caption">{item.title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Impact at a glance */}
      <section className="hx-section hx-impact-band" aria-labelledby="impact-glance-title">
        <div className="hx-impact-glance page-width">
          <div data-reveal>
            <p className="hx-eyebrow">Impact at a Glance</p>
            <h2 className="hx-h2" id="impact-glance-title">
              Creating Meaningful Change, <em>Everywhere.</em>
            </h2>
            <p className="hx-lede">
              A measurable difference in people&rsquo;s confidence, skills and career outcomes.
            </p>
          </div>
          <div className="hx-impact-glance-items" data-reveal>
            {glanceItems.map((item) => {
              const ItemIcon = item.icon;
              return (
                <div className="hx-impact-glance-item" key={item.label}>
                  <span className="hx-impact-glance-icon">
                    <ItemIcon size={19} aria-hidden="true" />
                  </span>
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Organizations */}
      <section className="hx-section" aria-labelledby="impact-orgs-title">
        <div className="hx-impact-orgs page-width" data-reveal>
          <div className="hx-impact-orgs-media">
            <img
              src={photos.training}
              alt="Deepak Raghav presenting to a corporate audience"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="hx-impact-orgs-copy">
            <p className="hx-eyebrow">Organizations &amp; Institutions</p>
            <h2 className="hx-h2" id="impact-orgs-title">
              Impact <em>Beyond Individuals.</em>
            </h2>
            <p className="hx-lede">
              Trusted by educational institutions and organizations for result-oriented training in
              communication, leadership and professional growth.
            </p>
            <Link className="hx-btn hx-btn-gold" to="/contact">
              Work With Me <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Transformation journey */}
      <section className="hx-section hx-impact-journey" aria-labelledby="impact-journey-title">
        <div className="page-width">
          <div className="hx-impact-journey-head" data-reveal>
            <p className="hx-eyebrow">The Transformation Journey</p>
            <h2 className="hx-h2" id="impact-journey-title">
              From Learning to <em>Lasting Results.</em>
            </h2>
          </div>
          <div className="hx-stepper" data-reveal>
            {journeySteps.map((step, index) => {
              const StepIcon = step.icon;
              return (
                <div className="hx-step" key={step.title}>
                  <span className="hx-step-icon">
                    <StepIcon size={19} aria-hidden="true" />
                  </span>
                  <b>{step.title}</b>
                  <p>{step.text}</p>
                  {index < journeySteps.length - 1 && (
                    <ArrowRight className="hx-journey-arrow" size={14} aria-hidden="true" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="hx-impact-cta-wrap page-width" aria-labelledby="impact-cta-title">
        <div className="hx-impact-cta" data-reveal>
          <div className="hx-impact-cta-media" aria-hidden="true">
            <img src={photos.about} alt="" loading="lazy" decoding="async" />
          </div>
          <div className="hx-impact-cta-copy">
            <p className="hx-eyebrow">Be Part of the Impact</p>
            <h2 className="hx-h2" id="impact-cta-title">
              Ready to Create Your <em>Success Story?</em>
            </h2>
            <p className="hx-lede">
              Join thousands of learners who have transformed their confidence, communication and
              career with practical learning.
            </p>
            <div className="hx-impact-cta-actions">
              <Link className="hx-btn hx-btn-gold" to="/programs">
                Explore Programs <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link className="hx-btn hx-btn-ghost" to="/contact">
                <MessageCircle size={14} aria-hidden="true" /> Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Learner story dialog */}
      <Dialog open={story !== null} onOpenChange={(open) => !open && setActiveStory(null)}>
        <DialogContent className="premium-dialog">
          {story && (
            <>
              <DialogHeader>
                <span className="dialog-eyebrow">LEARNER STORY</span>
                <DialogTitle>{story.title}</DialogTitle>
                <DialogDescription>
                  A learner story from the Inspire 10&times; community.
                </DialogDescription>
              </DialogHeader>
              <blockquote className="hx-story-quote">&ldquo;{story.quote}&rdquo;</blockquote>
              <div className="hx-story-meta">
                <b>{story.name}</b> <span aria-hidden="true">·</span> {story.role}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
