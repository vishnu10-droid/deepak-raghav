import { useState, type FormEvent } from "react";
import { ArrowRight, Loader2, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

import { validateLead, type FormErrors } from "@/lib/forms";
import { submitLead } from "@/lib/leads";
import { resources } from "@/lib/site-data";

export function LeadForm({
  idPrefix = "resource",
  defaultResource,
  compact = false,
}: {
  idPrefix?: string;
  defaultResource?: string;
  compact?: boolean;
}) {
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
      resource: String(formData.get("resource") ?? "").trim(),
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
      const result = await submitLead({ data: { kind: "resource", ...values } });
      toast.success("Guide request received.", {
        description: result.delivered
          ? "Your request is with the Inspire 10x team."
          : "For the fastest reply, message Deepak on Telegram.",
      });
      form.reset();
      setErrors({});
    } catch {
      toast.error("We couldn't send your request.", {
        description: "Please try again, or reach out directly on Telegram.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      className="resource-form"
      onSubmit={handleSubmit}
      noValidate
      aria-busy={submitting}
      data-reveal={compact ? undefined : true}
    >
      {!compact && (
        <>
          <span className="form-kicker">A GOOD FIRST STEP</span>
          <h3>
            Get the guide.
            <br />
            <em>Keep the momentum.</em>
          </h3>
          <p>Choose your free resource and leave your details to request access.</p>
        </>
      )}
      <label htmlFor={`${idPrefix}-name`}>Your name</label>
      <input
        id={`${idPrefix}-name`}
        name="name"
        autoComplete="name"
        placeholder="Name"
        maxLength={120}
        required
        aria-invalid={Boolean(errors.name)}
        aria-describedby={errors.name ? `${idPrefix}-name-error` : undefined}
      />
      {errors.name && (
        <p className="field-error" id={`${idPrefix}-name-error`} role="alert">
          {errors.name}
        </p>
      )}
      <label htmlFor={`${idPrefix}-email`}>Email address</label>
      <input
        id={`${idPrefix}-email`}
        name="email"
        type="email"
        autoComplete="email"
        placeholder="you@example.com"
        maxLength={200}
        required
        aria-invalid={Boolean(errors.email)}
        aria-describedby={errors.email ? `${idPrefix}-email-error` : undefined}
      />
      {errors.email && (
        <p className="field-error" id={`${idPrefix}-email-error`} role="alert">
          {errors.email}
        </p>
      )}
      <label htmlFor={`${idPrefix}-choice`}>Choose a resource</label>
      <select
        id={`${idPrefix}-choice`}
        name="resource"
        defaultValue={defaultResource ?? resources[0]?.title}
      >
        {resources.map((resource) => (
          <option key={resource.title} value={resource.title}>
            {resource.title}
          </option>
        ))}
      </select>
      <input
        className="honeypot"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />
      <button className="button button-gold form-submit" type="submit" disabled={submitting}>
        {submitting ? (
          <>
            <Loader2 size={16} className="spin" /> Sending request…
          </>
        ) : (
          <>
            Request my free guide <ArrowRight size={16} />
          </>
        )}
      </button>
      <span className="privacy-note">
        <ShieldCheck size={14} /> Your details are used to handle this request.
      </span>
    </form>
  );
}
