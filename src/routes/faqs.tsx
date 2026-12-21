import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useBooking } from "@/components/site/booking-context";
import { ClosingCta, PageHero } from "@/components/site/page-parts";
import { faqs, telegramUrl } from "@/lib/site-data";

export const Route = createFileRoute("/faqs")({
  head: () => ({
    meta: [
      { title: "FAQs | Deepak Raghav | Inspire 10x" },
      {
        name: "description",
        content:
          "Answers about program formats, mock interviews, 1-on-1 mentorship, corporate workshops, Telegram community and getting started.",
      },
      { property: "og:title", content: "FAQs | Deepak Raghav" },
      {
        property: "og:description",
        content: "Clarity before the first call: common questions about coaching and programs.",
      },
    ],
  }),
  component: FaqsPage,
});

function FaqsPage() {
  const { openBooking } = useBooking();

  return (
    <>
      <PageHero
        eyebrow="A FEW GOOD QUESTIONS"
        title={
          <>
            Clarity before <em>the first call.</em>
          </>
        }
        lede="Know what to expect, then choose the next step that feels right for you. If your question is not here, ask directly."
      />

      <section className="section faq-section page-width section-tight" id="questions">
        <div className="faq-layout">
          <div className="faq-intro" data-reveal>
            <div className="eyebrow">
              <span className="eyebrow-line" /> THE DETAILS
            </div>
            <h2>
              Answers,
              <br />
              <em>before you commit.</em>
            </h2>
            <p>
              The format, timing and depth of each engagement are confirmed in conversation. These
              answers cover the most common starting points.
            </p>
            <div className="faq-side-note">
              <span className="faq-note-mark">“</span>
              <span>
                Confidence comes from preparation—and preparation starts with a good question.
              </span>
            </div>
            <div className="faq-contact-card">
              <h3>Still deciding?</h3>
              <p>Ask in the community or map it out in a strategy session.</p>
              <div className="faq-contact-actions">
                <button className="button button-gold" onClick={() => openBooking()}>
                  Book a session <ArrowRight size={14} />
                </button>
                <a
                  className="button button-glass"
                  href={telegramUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle size={14} /> Telegram
                </a>
              </div>
            </div>
          </div>
          <Accordion type="single" collapsible className="faq-accordion" data-reveal>
            {faqs.map((item, index) => (
              <AccordionItem value={`faq-${index + 1}`} key={item.question}>
                <AccordionTrigger>
                  <span className="faq-number">{String(index + 1).padStart(2, "0")}</span>
                  <span>{item.question}</span>
                </AccordionTrigger>
                <AccordionContent>{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="page-width section-tight">
        <div className="inline-band" data-reveal>
          <div>
            <span className="eyebrow">STILL HAVE A QUESTION?</span>
            <h3>The fastest answer is usually a direct conversation.</h3>
          </div>
          <div className="inline-band-actions">
            <a className="button button-glass" href={telegramUrl} target="_blank" rel="noreferrer">
              <MessageCircle size={15} /> Ask on Telegram
            </a>
            <button className="button button-gold" onClick={() => openBooking()}>
              Book a strategy session <ArrowUpRight size={15} />
            </button>
          </div>
        </div>
      </section>

      <ClosingCta
        eyebrow="ONE CONVERSATION CAN CHANGE THE PLAN"
        title={
          <>
            Ready when <em>you are.</em>
          </>
        }
      />
    </>
  );
}
