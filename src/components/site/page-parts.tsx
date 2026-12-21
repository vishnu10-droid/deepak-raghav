import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, MessageCircle } from "lucide-react";

import { useBooking } from "@/components/site/booking-context";
import { metrics, telegramUrl, type Program } from "@/lib/site-data";

function AnimatedMetric({
  value,
  suffix,
  label,
}: {
  value: number;
  suffix: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let started = false;
    const observer = new IntersectionObserver((entries) => {
      if (!entries[0]?.isIntersecting || started) return;
      started = true;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / 1400);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplay(Math.round(value * eased));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <div className="metric" ref={ref}>
      <strong>
        {display}
        <span>{suffix}</span>
      </strong>
      <span>{label}</span>
    </div>
  );
}

export function MetricsRibbon() {
  return (
    <section className="metrics-ribbon" aria-label="Career coaching impact metrics">
      <div className="metrics-inner page-width" data-reveal>
        {metrics.map((metric, index) => (
          <Fragment key={metric.label}>
            {index > 0 && <div className="metric-divider" />}
            <AnimatedMetric value={metric.value} suffix={metric.suffix} label={metric.label} />
          </Fragment>
        ))}
      </div>
    </section>
  );
}

export function PageHero({
  eyebrow,
  title,
  lede,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lede: string;
  children?: ReactNode;
}) {
  return (
    <section className="page-hero page-width">
      <div className="page-hero-copy" data-reveal>
        <div className="eyebrow">
          <span className="eyebrow-line" /> {eyebrow}
        </div>
        <h1>{title}</h1>
        <p className="page-hero-lede">{lede}</p>
        {children}
      </div>
      <div className="page-hero-mark" aria-hidden="true">
        <span className="page-hero-mark-ring" />
        <b>10×</b>
        <small>INSPIRE</small>
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  centered = false,
}: {
  eyebrow: string;
  title: ReactNode;
  text?: string;
  centered?: boolean;
}) {
  return (
    <div className={`section-heading ${centered ? "section-heading-centered" : ""}`} data-reveal>
      <div className="eyebrow">
        <span className="eyebrow-line" /> {eyebrow}
      </div>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

export function ProgramCard({
  program,
  index,
  onExplore,
}: {
  program: Program;
  index: number;
  onExplore?: () => void;
}) {
  const ProgramIcon = program.icon;
  return (
    <article className={`program-card ${index === 0 ? "program-card-featured" : ""}`} data-reveal>
      <div className="program-card-top">
        <span className="program-icon">
          <ProgramIcon size={20} />
        </span>
        <span className="program-number">0{index + 1}</span>
      </div>
      <p className="program-eyebrow">{program.eyebrow}</p>
      <h3>{program.title}</h3>
      <p className="program-description">{program.description}</p>
      <div className="program-meta">
        <span>
          <span className="meta-dot" /> <b>Timing</b> {program.duration}
        </span>
        <span>
          <span className="meta-dot meta-dot-green" /> <b>For</b> {program.level}
        </span>
      </div>
      <ul className="program-outcomes">
        {program.outcomes.slice(0, 3).map((outcome) => (
          <li key={outcome}>{outcome}</li>
        ))}
      </ul>
      {onExplore ? (
        <button className="program-link" type="button" onClick={onExplore}>
          Explore program <ArrowUpRight size={16} />
        </button>
      ) : (
        <Link className="program-link" to="/programs">
          Explore program <ArrowUpRight size={16} />
        </Link>
      )}
    </article>
  );
}

export function ClosingCta({
  eyebrow = "YOUR NEXT CHAPTER STARTS HERE",
  title,
  text = "Bring your next big move into focus—with a clear plan, deliberate practice and guidance built around you.",
  showSeal = true,
}: {
  eyebrow?: string;
  title?: ReactNode;
  text?: string;
  showSeal?: boolean;
}) {
  const { openBooking } = useBooking();

  return (
    <section className="closing-section page-width">
      <div className="closing-glow" />
      <div className="closing-content" data-reveal>
        <div className="eyebrow">
          <span className="eyebrow-line" /> {eyebrow}
        </div>
        <h2>
          {title ?? (
            <>
              Ready to accelerate your career <em>by 10×?</em>
            </>
          )}
        </h2>
        <p>{text}</p>
        <div className="closing-actions">
          <button className="button button-gold button-large" onClick={() => openBooking()}>
            Book a strategy session <ArrowUpRight size={17} />
          </button>
          <a
            className="button button-glass button-large"
            href={telegramUrl}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={17} /> Join the Telegram community
          </a>
        </div>
      </div>
      {showSeal ? (
        <div className="closing-seal" aria-hidden="true">
          <span>DR</span>
          <small>
            INSPIRE
            <br />
            10×
          </small>
        </div>
      ) : null}
    </section>
  );
}
