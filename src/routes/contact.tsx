import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Clock3, MessageCircle, ShieldCheck } from "lucide-react";

import { BookingForm } from "@/components/site/booking";
import { PageHero } from "@/components/site/page-parts";
import { bookingSteps, telegramUrl } from "@/lib/site-data";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Book a Strategy Session | Deepak Raghav" },
      {
        name: "description",
        content:
          "Book a strategy session with Deepak Raghav or connect directly on Telegram. Share your goal and get a clearer next step.",
      },
      { property: "og:title", content: "Contact | Deepak Raghav" },
      {
        property: "og:description",
        content: "A conversation, not a commitment. Start with your next move.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="START A CONVERSATION"
        title={
          <>
            Tell us what you’re <em>working toward.</em>
          </>
        }
        lede="A strategy session is a conversation, not a commitment. Share where you are and what you want to prepare for, and we’ll take it from there."
      />

      <section className="section page-width contact-layout section-tight">
        <div className="contact-panel" id="book" data-reveal>
          <span className="form-kicker">BOOK A STRATEGY SESSION</span>
          <h2>
            Let’s map <em>your next move.</em>
          </h2>
          <p>
            Requests are read personally. Tell us the moment you’re preparing for and the form that
            fits best.
          </p>
          <BookingForm />
        </div>

        <aside className="contact-aside">
          <div className="contact-channel" data-reveal>
            <span className="contact-channel-icon">
              <MessageCircle size={20} />
            </span>
            <h3>Telegram community</h3>
            <p>
              Join for career notes, resource drops and the fastest way to ask a direct question.
            </p>
            <a className="button button-glass" href={telegramUrl} target="_blank" rel="noreferrer">
              Join on Telegram <ArrowUpRight size={14} />
            </a>
          </div>

          <div className="contact-steps" data-reveal>
            <span className="contact-steps-heading">WHAT HAPPENS NEXT</span>
            {bookingSteps.map((step) => (
              <div className="contact-step" key={step.number}>
                <span className="contact-step-number">{step.number}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="contact-note" data-reveal>
            <span>
              <Clock3 size={15} /> Requests are reviewed in the order they arrive.
            </span>
            <span>
              <ShieldCheck size={15} /> Your details are used only to handle this enquiry.
            </span>
          </div>
        </aside>
      </section>

      <section className="page-width section-tight">
        <div className="inline-band" data-reveal>
          <div>
            <span className="eyebrow">PLANNING FOR A TEAM?</span>
            <h3>Corporate workshops, leadership cohorts and interview labs.</h3>
          </div>
          <div className="inline-band-actions">
            <a className="button button-gold" href="#book">
              Share your team’s needs <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
