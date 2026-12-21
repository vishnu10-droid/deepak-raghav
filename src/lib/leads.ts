import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

/**
 * Lead capture for the Inspire 10x site.
 *
 * Storage and owner notification are environment-driven so the same code works
 * locally, on Lovable Cloud and on any Node/Workers host:
 *
 *   SUPABASE_URL / VITE_SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY  -> save the lead
 *   RESEND_API_KEY + OWNER_EMAIL + LEAD_FROM_EMAIL                 -> email the owner
 *   TELEGRAM_BOT_TOKEN + OWNER_TELEGRAM_CHAT_ID                    -> Telegram the owner
 *
 * When nothing is configured the lead is logged on the server and the visitor
 * still gets a graceful confirmation. See LEAD-CAPTURE.md for setup.
 */

export const leadSchema = z.object({
  kind: z.enum(["strategy-session", "resource"]),
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  email: z.string().trim().email("Enter a valid email address.").max(200),
  program: z.string().trim().max(160).optional().default(""),
  message: z.string().trim().max(2000).optional().default(""),
  resource: z.string().trim().max(160).optional().default(""),
  // Honeypot: real visitors never fill this hidden field.
  website: z.string().max(0).optional().default(""),
});

export type LeadInput = z.infer<typeof leadSchema>;
export type LeadResult = { ok: boolean; delivered: boolean; error?: string };

type StoredLead = LeadInput & { id: string; createdAt: string };

function leadSummary(lead: StoredLead): string {
  const lines = [
    `New ${lead.kind === "resource" ? "resource request" : "strategy-session request"}`,
    `Name: ${lead.name}`,
    `Email: ${lead.email}`,
  ];
  if (lead.program) lines.push(`Program: ${lead.program}`);
  if (lead.resource) lines.push(`Resource: ${lead.resource}`);
  if (lead.message) lines.push(`Goal: ${lead.message}`);
  lines.push(`Received: ${lead.createdAt}`);
  return lines.join("\n");
}

async function storeLead(lead: StoredLead): Promise<boolean> {
  const url = process.env["SUPABASE_URL"] ?? process.env["VITE_SUPABASE_URL"];
  const key = process.env["SUPABASE_SERVICE_ROLE_KEY"];
  if (!url || !key) return false;

  try {
    const response = await fetch(`${url.replace(/\/+$/, "")}/rest/v1/leads`, {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        id: lead.id,
        kind: lead.kind,
        name: lead.name,
        email: lead.email,
        program: lead.program || null,
        message: lead.message || null,
        resource: lead.resource || null,
        source: "inspire10x-website",
        created_at: lead.createdAt,
      }),
    });

    if (!response.ok) {
      console.error("[lead] Supabase insert failed:", response.status, await response.text());
      return false;
    }
    return true;
  } catch (error) {
    console.error("[lead] Supabase insert error:", error);
    return false;
  }
}

async function notifyByEmail(lead: StoredLead): Promise<boolean> {
  const apiKey = process.env["RESEND_API_KEY"];
  const ownerEmail = process.env["OWNER_EMAIL"];
  if (!apiKey || !ownerEmail) return false;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env["LEAD_FROM_EMAIL"] ?? "Inspire 10x <onboarding@resend.dev>",
        to: [ownerEmail],
        reply_to: lead.email,
        subject: `New ${lead.kind === "resource" ? "guide request" : "strategy session"} from ${lead.name}`,
        text: leadSummary(lead),
      }),
    });

    if (!response.ok) {
      console.error("[lead] Resend notification failed:", response.status, await response.text());
      return false;
    }
    return true;
  } catch (error) {
    console.error("[lead] Resend notification error:", error);
    return false;
  }
}

async function notifyByTelegram(lead: StoredLead): Promise<boolean> {
  const token = process.env["TELEGRAM_BOT_TOKEN"];
  const chatId = process.env["OWNER_TELEGRAM_CHAT_ID"];
  if (!token || !chatId) return false;

  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: leadSummary(lead) }),
    });

    if (!response.ok) {
      console.error("[lead] Telegram notification failed:", response.status, await response.text());
      return false;
    }
    return true;
  } catch (error) {
    console.error("[lead] Telegram notification error:", error);
    return false;
  }
}

export const submitLead = createServerFn({ method: "POST" })
  .validator((input: unknown) => leadSchema.parse(input))
  .handler(async ({ data }): Promise<LeadResult> => {
    // Honeypot filled: pretend success, do nothing.
    if (data.website) return { ok: true, delivered: true };

    const lead: StoredLead = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };

    const [stored, emailed, telegrammed] = await Promise.all([
      storeLead(lead),
      notifyByEmail(lead),
      notifyByTelegram(lead),
    ]);

    const delivered = stored || emailed || telegrammed;

    if (!delivered) {
      console.warn(
        "[lead] No storage or notification channel configured. Captured lead:\n" +
          leadSummary(lead),
      );
    }

    return { ok: true, delivered };
  });
