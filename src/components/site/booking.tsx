import { useCallback, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { ArrowRight, Loader2, Mail } from "lucide-react";
import { toast } from "sonner";

import { BookingContext } from "@/components/site/booking-context";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { validateLead, type FormErrors } from "@/lib/forms";
import { submitLead } from "@/lib/leads";
import { programs } from "@/lib/site-data";

export function BookingForm({
  program = "",
  onSuccess,
}: {
  program?: string;
  onSuccess?: () => void;
}) {
  const [interest, setInterest] = useState(program);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    const form = event.currentTarget;
    const formData = new FormData(form);
    const values = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      program: String(formData.get("program") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
      website: String(formData.get("website") ?? ""),
    };

    const nextErrors = validateLead(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      toast.error("Please check the highlighted fields.");
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitLead({ data: { kind: "strategy-session", ...values } });
      toast.success("Strategy-session request received.", {
        description: result.delivered
          ? "Deepak's team will get back to you shortly."
          : "For the fastest reply, message Deepak on Telegram.",
      });
      form.reset();
      setInterest("");
      setErrors({});
      onSuccess?.();
    } catch {
      toast.error("We couldn't send your request.", {
        description: "Please try again, or reach out directly on Telegram.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="booking-form" onSubmit={handleSubmit} noValidate aria-busy={submitting}>
      <div className="form-field-row">
        <div>
          <label htmlFor="booking-name">Your name</label>
          <input
            id="booking-name"
            name="name"
            autoComplete="name"
            placeholder="Name"
            required
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "booking-name-error" : undefined}
          />
          {errors.name && (
            <p className="field-error" id="booking-name-error" role="alert">
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="booking-email">Email address</label>
          <input
            id="booking-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "booking-email-error" : undefined}
          />
          {errors.email && (
            <p className="field-error" id="booking-email-error" role="alert">
              {errors.email}
            </p>
          )}
        </div>
      </div>
      <label htmlFor="booking-interest">What would you like to explore?</label>
      <select
        id="booking-interest"
        name="program"
        value={interest}
        onChange={(event) => setInterest(event.target.value)}
      >
        <option value="">Help me choose</option>
        {programs.map((item) => (
          <option value={item.title} key={item.title}>
            {item.title}
          </option>
        ))}
        <option value="Corporate workshop">Corporate workshop</option>
      </select>
      <label htmlFor="booking-message">What would you like to achieve?</label>
      <textarea
        id="booking-message"
        name="message"
        rows={3}
        maxLength={2000}
        placeholder="A few words about your goal or upcoming opportunity…"
      />
      <input
        className="honeypot"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />
      <button
        className="button button-gold button-large form-submit"
        type="submit"
        disabled={submitting}
      >
        {submitting ? (
          <>
            <Loader2 size={16} className="spin" /> Sending request…
          </>
        ) : (
          <>
            Send strategy-session request <ArrowRight size={16} />
          </>
        )}
      </button>
      <p className="privacy-note">
        <Mail size={14} /> Your request is stored securely and sent to the project owner.
      </p>
    </form>
  );
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [program, setProgram] = useState("");

  const openBooking = useCallback((nextProgram = "") => {
    setProgram(nextProgram);
    setOpen(true);
  }, []);

  const value = useMemo(() => ({ openBooking }), [openBooking]);

  return (
    <BookingContext.Provider value={value}>
      {children}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="premium-dialog booking-dialog">
          <DialogHeader>
            <span className="dialog-eyebrow">A CONVERSATION, NOT A COMMITMENT</span>
            <DialogTitle>Let’s map your next move.</DialogTitle>
            <DialogDescription>
              Share a little about what you’re working toward. Your request will be sent to the
              Inspire 10× team.
            </DialogDescription>
          </DialogHeader>
          <BookingForm key={program} program={program} onSuccess={() => setOpen(false)} />
        </DialogContent>
      </Dialog>
    </BookingContext.Provider>
  );
}
