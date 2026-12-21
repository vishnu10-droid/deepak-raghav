# Lead capture setup

The site sends both lead forms (strategy session + free guide) through the
`submitLead` server function in `src/lib/leads.ts`. Nothing secret ever reaches
the browser: storage and notification happen on the server only.

## What happens out of the box

- The form is validated in the browser and again on the server with Zod.
- If no integration is configured, the lead is printed in the server log and the
  visitor still gets a confirmation toast. Nothing is lost silently, but nothing
  is persisted either.

## Environment variables

Set these in the hosting environment (Lovable Cloud / Vercel / Workers). Never
commit them.

| Variable | Purpose |
| --- | --- |
| `SUPABASE_URL` (or `VITE_SUPABASE_URL`) | Supabase / Lovable Cloud project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only key used to insert leads |
| `RESEND_API_KEY` | Resend key for owner email notifications |
| `OWNER_EMAIL` | Where new-lead emails are sent |
| `LEAD_FROM_EMAIL` | Optional verified sender, e.g. `Inspire 10x <leads@yourdomain.com>` |
| `TELEGRAM_BOT_TOKEN` | Bot token for Telegram owner notifications |
| `OWNER_TELEGRAM_CHAT_ID` | Chat id that receives the Telegram message |

## Leads table

The insert targets a `leads` table through Supabase's REST API. Because the
database schema is managed by Lovable, create it in the Lovable editor (do not
add migrations by hand here). Expected columns:

```sql
create table leads (
  id uuid primary key,
  kind text not null,
  name text not null,
  email text not null,
  program text,
  message text,
  resource text,
  source text,
  created_at timestamptz not null default now()
);
```

Keep row-level security enabled and do not expose the service-role key to the
client. If Lovable Cloud is connected, the platform can provision this table and
the environment variables for you.
