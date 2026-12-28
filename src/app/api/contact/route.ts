import { Resend } from "resend";
import { contactSchema, type ContactResponse } from "@/lib/contact-schema";

const MAX_BODY = 20_000;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

// Best effort: memory is per server instance. Add a platform rate limit if spam becomes a problem.
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) return true;
  hits.set(ip, [...recent, now]);
  return false;
}

const reply = (body: ContactResponse, status: number) => Response.json(body, { status });

export async function POST(request: Request) {
  const raw = await request.text();
  if (raw.length > MAX_BODY) return reply({ ok: false, code: "invalid" }, 413);

  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return reply({ ok: false, code: "invalid" }, 400);
  }

  const parsed = contactSchema.safeParse(json);
  if (!parsed.success || parsed.data.website) return reply({ ok: false, code: "invalid" }, 400);

  const { RESEND_API_KEY, CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_FROM_EMAIL || !CONTACT_TO_EMAIL) {
    return reply({ ok: false, code: "not_configured" }, 503);
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) return reply({ ok: false, code: "rate_limited" }, 429);

  const { name, company, email, phone, type, origin, destination, cargo, message } = parsed.data;
  const freight = type === "Freight" ? [`From: ${origin || "Not given"}`, `To: ${destination || "Not given"}`, `Cargo: ${cargo || "Not given"}`] : [];
  try {
    const { error } = await new Resend(RESEND_API_KEY).emails.send({
      from: CONTACT_FROM_EMAIL,
      to: CONTACT_TO_EMAIL,
      replyTo: email,
      subject: `Website enquiry: ${type} (${name})`,
      text: [
        `Name: ${name}`,
        `Company: ${company || "Not given"}`,
        `Email: ${email}`,
        `Phone: ${phone || "Not given"}`,
        `Enquiry: ${type}`,
        ...freight,
        "",
        message,
      ].join("\n"),
    });
    if (error) {
      console.error("Contact form: Resend rejected the message", error.name, error.message);
      return reply({ ok: false, code: "delivery_failed" }, 502);
    }
  } catch (error) {
    console.error("Contact form: could not reach Resend", error instanceof Error ? error.message : error);
    return reply({ ok: false, code: "delivery_failed" }, 502);
  }
  return reply({ ok: true }, 200);
}
