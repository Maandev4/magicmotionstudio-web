import { NextResponse } from "next/server";

// Quote form endpoint. Sends the lead by email through Resend once RESEND_API_KEY + CONTACT_TO are set (integration step 8.2);
// until then it answers 503 so the form shows its error state instead of pretending a lead was delivered.
export async function POST(req: Request) {
  const form = await req.formData();
  const get = (k: string) =>
    String(form.get(k) ?? "")
      .trim()
      .slice(0, 500);
  const wantsJson = req.headers.get("accept")?.includes("application/json");
  const reply = (ok: boolean, status: number) =>
    wantsJson
      ? NextResponse.json({ ok }, { status })
      : NextResponse.redirect(
          new URL(ok ? "/?sent=1#book" : "/contact/", req.url),
          303,
        );

  if (get("website")) return reply(true, 200); // honeypot: pretend success for bots
  const lead = {
    name: get("name"),
    email: get("email"),
    need: get("need"),
    budget: get("budget") || "Not sure",
    message: String(form.get("message") ?? "").trim().slice(0, 2000),
    source: get("source") || "site",
    heard: get("heard") || "(not given)",
  };
  // Budget and project details are required (owner 2026-12-03).
  if (!lead.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email) || !get("budget") || lead.message.length < 10)
    return reply(false, 400);

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  if (!key || !to) return reply(false, 503);
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Magic Motion Studio <quotes@magicmotionstudio.com>",
      to,
      reply_to: lead.email,
      subject: `New quote request: ${lead.need} (${lead.budget})`,
      text: `Name: ${lead.name}\nEmail: ${lead.email}\nNeed: ${lead.need}\nBudget: ${lead.budget}\nSource: ${lead.source}\nHeard about us: ${lead.heard}\n\nMessage:\n${lead.message || "(none)"}`,
    }),
  });
  return reply(res.ok, res.ok ? 200 : 502);
}
