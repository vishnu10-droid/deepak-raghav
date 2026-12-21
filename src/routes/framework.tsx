import { useState, type KeyboardEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  ChevronDown,
  MessageCircle,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";

import { useBooking } from "@/components/site/booking-context";
import { ClosingCta, PageHero, SectionHeading } from "@/components/site/page-parts";
import { frameworkSteps } from "@/lib/site-data";

export const Route = createFileRoute("/framework")({
  head: () => ({
    meta: [
      { title: "The Inspire 10x Career Framework | Deepak Raghav" },
      {
        name: "description",
        content:
          "A four-step framework: baseline assessment, strategic narrative, high-stakes simulation and sustainable 10x growth.",
      },
      { property: "og:title", content: "The Inspire 10x Career Framework" },
      {
        property: "og:description",
        content: "Clarity into confidence, and confidence into your next move.",
      },
    ],
  }),
  component: FrameworkPage,
});

const phases = [
  {
    icon: Target,
    title: "Discover",
    text: "Understand the goal, the gaps and the moments that matter most.",
  },
  {
    icon: MessageCircle,
    title: "Practice",
    text: "Build the story, then rehearse it in realistic rooms with feedback.",
  },
  {
    icon: TrendingUp,
    title: "Grow",
    text: "Turn readiness into a plan you can keep using after the session ends.",
  },
];

function FrameworkPage() {
  const { openBooking } = useBooking();
  const [activeStep, setActiveStep] = useState(frameworkSteps[0]?.number ?? "01");

  const handleStepKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const keys = ["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight", "Home", "End"];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    const currentIndex = frameworkSteps.findIndex((step) => step.number === activeStep);
    const offset = event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : -1;
    const nextIndex =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? frameworkSteps.length - 1
          : (currentIndex + offset + frameworkSteps.length) % frameworkSteps.length;
    const nextStep = frameworkSteps[nextIndex];
    if (!nextStep) return;
    setActiveStep(nextStep.number);
    document.getElementById(`step-tab-${nextStep.number}`)?.focus();
  };

  return (
    <>
      <PageHero
        eyebrow="THE INSPIRE 10× FRAMEWORK"
        title={
          <>
            Growth isn’t a guess. <em>It’s a process.</em>
          </>
        }
        lede="A four-step pathway that turns clarity into confidence, and confidence into your next move. Explore each stage below."
      >
        <div className="page-hero-actions">
          <button className="button button-gold" onClick={() => openBooking()}>
            Start with a strategy session <ArrowRight size={15} />
          </button>
        </div>
      </PageHero>

      <section className="section framework-section page-width section-tight" id="pathway">
        <div className="framework-intro" data-reveal>
          <div className="eyebrow">
            <span className="eyebrow-line" /> THE FOUR STEPS
          </div>
          <h2>
            From where you are
            <br />
            <em>to where you’re going.</em>
          </h2>
          <p>
            Each step builds on the last. You can enter the framework at the stage that matches your
            moment.
          </p>
          <div className="framework-note">
            <span className="note-star">
              <Sparkles size={16} />
            </span>
            <span>
              <b>Built around your starting point</b>
              <small>Progress at a pace that supports real change.</small>
            </span>
          </div>
        </div>
        <div className="framework-workspace" data-reveal>
          <div className="framework-tabs" role="tablist" aria-label="Inspire 10x framework steps">
            {frameworkSteps.map((step) => {
              const StepIcon = step.icon;
              const isActive = step.number === activeStep;
              return (
                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`step-panel-${step.number}`}
                  id={`step-tab-${step.number}`}
                  className={`framework-tab ${isActive ? "is-active" : ""}`}
                  data-step={step.number}
                  key={step.number}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveStep(step.number)}
                  onKeyDown={handleStepKeyDown}
                >
                  <span className="step-icon">
                    <StepIcon size={17} />
                  </span>
                  <span className="step-tab-title">{step.title}</span>
                  <ChevronDown size={14} className="step-chevron" />
                </button>
              );
            })}
          </div>
          <div className="framework-panels">
            {frameworkSteps.map((step) => (
              <div
                className={`framework-panel ${step.number === activeStep ? "is-visible" : ""}`}
                id={`step-panel-${step.number}`}
                role="tabpanel"
                aria-labelledby={`step-tab-${step.number}`}
                key={step.number}
              >
                <span className="panel-number">STEP {step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.detail}</p>
                <div className="panel-outcome">
                  <Check size={15} />
                  <span>
                    <b>What you build</b>
                    {step.outcome}
                  </span>
                </div>
                <ul className="panel-deliverables">
                  {step.deliverables.map((item) => (
                    <li key={item}>
                      <Check size={13} /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="framework-progress">
            <span className="progress-line">
              <span />
            </span>
            <span>
              CLARITY <ArrowRight size={12} /> MOMENTUM
            </span>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="page-width">
          <SectionHeading
            centered
            eyebrow="HOW AN ENGAGEMENT FLOWS"
            title={
              <>
                Three phases. <em>One direction.</em>
              </>
            }
            text="The framework is flexible, but the intention is consistent: practice that transfers into real rooms."
          />
          <div className="format-grid">
            {phases.map((phase, index) => {
              const PhaseIcon = phase.icon;
              return (
                <article className="format-card" key={phase.title} data-reveal>
                  <span className="phase-index">0{index + 1}</span>
                  <span className="format-icon">
                    <PhaseIcon size={18} />
                  </span>
                  <h3>{phase.title}</h3>
                  <p>{phase.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="page-width section-tight">
        <div className="inline-band" data-reveal>
          <div>
            <span className="eyebrow">WANT THE FULL WALKTHROUGH?</span>
            <h3>Bring one real goal and we’ll map the steps together.</h3>
          </div>
          <div className="inline-band-actions">
            <button className="button button-gold" onClick={() => openBooking()}>
              Book a strategy session <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>

      <ClosingCta
        eyebrow="READY TO BEGIN?"
        title={
          <>
            Clarity first. <em>Then momentum.</em>
          </>
        }
      />
    </>
  );
}
