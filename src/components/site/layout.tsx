import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowRight, Facebook, Instagram, Loader2, Mail, MapPin, Menu, Phone, Send, X } from "lucide-react";
import { toast } from "sonner";

import { BookingProvider } from "@/components/site/booking";
import { useBooking } from "@/components/site/booking-context";
import { ThemeToggle } from "@/components/site/theme-toggle";
import { submitLead } from "@/lib/leads";
import { navItems, facebookUrl, instagramUrl, telegramUrl } from "@/lib/site-data";

function useRevealOnScroll() {
  useEffect(() => {
    const revealAll = () =>
      document
        .querySelectorAll<HTMLElement>("[data-reveal]:not(.is-revealed)")
        .forEach((element) => element.classList.add("is-revealed"));

    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      revealAll();
      return;
    }

    document.body.classList.add("reveal-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 },
    );

    const observePending = () => {
      document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-revealed)").forEach(
        (element) => observer.observe(element),
      );
    };
    observePending();

    // Route content can mount after the effect runs (lazy route chunks), so keep
    // watching for new [data-reveal] elements instead of only checking once.
    const mutations = new MutationObserver(observePending);
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
    };
  }, []);
}

function useScrollTriggerRefresh(pathname: string) {
  useEffect(() => {
    // ScrollTrigger caches trigger positions at load time. After a client-side
    // navigation those positions are stale, so nudge it to recalculate while the
    // new route (and its lazy GSAP setup) settles. A resize event is
    // ScrollTrigger's own refresh hook.
    const poke = () => window.dispatchEvent(new Event("resize"));
    const timers = [600, 1400, 2400, 3600, 5000].map((delay) =>
      window.setTimeout(poke, delay),
    );
    // Late-loading images change the page height after the initial layout.
    document.addEventListener("load", poke, true);
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      document.removeEventListener("load", poke, true);
    };
  }, [pathname]);
}

function BrandLockup({ onClick }: { onClick?: () => void }) {
  return (
    <Link to="/" className="hx-brand" aria-label="Deepak Raghav, home" onClick={onClick}>
      <span className="hx-brand-mark" aria-hidden="true">
        DR
      </span>
      <span className="hx-brand-text">
        <span className="hx-brand-name">Deepak Raghav</span>
        <span className="hx-brand-role">Career Coach &amp; Trainer</span>
      </span>
    </Link>
  );
}

function SiteHeader() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const { openBooking } = useBooking();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="hx-header">
      <div className="hx-nav-wrap">
        <BrandLockup onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} />

        <nav className={`hx-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={pathname === item.to ? "is-current" : undefined}
              aria-current={pathname === item.to ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hx-nav-actions">
          <button type="button" className="hx-connect" onClick={() => openBooking()}>
            Let&rsquo;s Connect <ArrowRight size={14} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="hx-menu-btn"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}

function StayUpdatedForm() {
  const [subscribing, setSubscribing] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (subscribing) return;
    const form = event.currentTarget;
    const email = String(new FormData(form).get("email") ?? "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    setSubscribing(true);
    try {
      const result = await submitLead({
        data: {
          kind: "resource",
          name: "Newsletter subscriber",
          email,
          resource: "Newsletter",
        },
      });
      toast.success("You’re on the list.", {
        description: result.delivered
          ? "Practical career notes will land in your inbox."
          : "Thanks for subscribing to Inspire 10× updates.",
      });
      form.reset();
    } catch {
      toast.error("We couldn’t subscribe you just now.", {
        description: "Please try again in a moment.",
      });
    } finally {
      setSubscribing(false);
    }
  };

  return (
    <form className="hx-newsletter" onSubmit={handleSubmit} aria-busy={subscribing}>
      <input
        type="email"
        name="email"
        placeholder="Enter your email"
        aria-label="Email address"
        autoComplete="email"
        required
      />
      <button type="submit" aria-label="Subscribe" disabled={subscribing}>
        {subscribing ? (
          <Loader2 className="spin" size={15} aria-hidden="true" />
        ) : (
          <ArrowRight size={15} aria-hidden="true" />
        )}
      </button>
    </form>
  );
}

function SiteFooter() {
  return (
    <footer className="hx-footer">
      <div className="hx-footer-inner page-width">
        <div className="hx-footer-grid">
          <div className="hx-footer-brand">
            <BrandLockup />
            <p>
              Helping you build confidence, master communication and unlock your true potential.
            </p>
            <div className="hx-socials">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram profile"
              >
                <Instagram size={15} aria-hidden="true" />
              </a>
              <a
                href={facebookUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook profile"
              >
                <Facebook size={15} aria-hidden="true" />
              </a>
              <a
                href={telegramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Telegram community"
              >
                <Send size={15} aria-hidden="true" />
              </a>
              <a href="tel:+919876543210" aria-label="Call Deepak Raghav">
                <Phone size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          <nav className="hx-footer-col" aria-label="Quick links">
            <span className="hx-footer-head">Quick Links</span>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/programs">Programs</Link>
            <Link to="/impact">Testimonials</Link>
          </nav>

          <nav className="hx-footer-col" aria-label="Learning">
            <span className="hx-footer-head">Learning</span>
            <Link to="/learning">Learning Center</Link>
            <Link to="/framework">Framework</Link>
            <Link to="/resources">Resources</Link>
            <Link to="/faqs">FAQs</Link>
            <Link to="/contact">Contact</Link>
          </nav>

          <div className="hx-footer-col">
            <span className="hx-footer-head">Get in Touch</span>
            <a href="tel:+919876543210">
              <Phone size={13} aria-hidden="true" /> +91 98765 43210
            </a>
            <a href="mailto:contact@deepakraghav.in">
              <Mail size={13} aria-hidden="true" /> contact@deepakraghav.in
            </a>
            <span>
              <MapPin size={13} aria-hidden="true" /> New Delhi, India
            </span>
          </div>

          <div className="hx-footer-news">
            <span className="hx-footer-head">Stay Updated</span>
            <p>Get practical tips on career, confidence and personal growth.</p>
            <StayUpdatedForm />
          </div>
        </div>

        <div className="hx-footer-bottom">
          <span className="hx-footer-credit">
            © 2026 Deepak Raghav. All Rights Reserved.
              Developed by{" "}
            <a href="https://www.aischolars.in/" target="_blank" rel="noreferrer">
              Ai Scholars.
            </a>{" "}
          </span>
          <span className="hx-legal">
            Privacy Policy <i>·</i> Terms <i>·</i> Disclaimer
          </span>
        </div>
      </div>
    </footer>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  useRevealOnScroll();
  useScrollTriggerRefresh(pathname);

  return (
    <BookingProvider>
      <div className="site-shell" id="top">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <ThemeToggle />
      </div>
    </BookingProvider>
  );
}
