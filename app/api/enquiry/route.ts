import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import nodemailer from "nodemailer";
import { enquirySchema, fieldErrors, type Enquiry } from "@/lib/enquiry";
import { site } from "@/lib/site";

export const runtime = "nodejs";

const WINDOW = 10 * 60_000;
const LIMIT = 5;
const hits = new Map<string, number[]>();

function limited(ip: string) {
  const now = Date.now();
  if (hits.size > 5000) for (const [k, v] of hits) if (now - v[v.length - 1] > WINDOW) hits.delete(k);
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  if (recent.length >= LIMIT) return true;
  hits.set(ip, [...recent, now]);
  return false;
}

type Entry = Omit<Enquiry, "website"> & { id: string; receivedAt: string };

async function saveToLog(entry: Entry) {
  const dir = process.env.ENQUIRY_LOG_DIR;
  // Serverless disks are wiped, so a write there must not count as delivered.
  if (dir === "off" || process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME) return false;
  const folder = dir || path.join(/* turbopackIgnore: true */ process.cwd(), "data");
  await mkdir(folder, { recursive: true });
  await appendFile(path.join(folder, "enquiries.jsonl"), JSON.stringify(entry) + "\n", "utf8");
  return true;
}

async function sendEmail(e: Entry) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, ENQUIRY_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return false;
  const port = Number(SMTP_PORT) || 465;
  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    connectionTimeout: 10_000,
    socketTimeout: 15_000,
  });
  await transport.sendMail({
    from: { name: `${site.name} website`, address: SMTP_USER },
    to: ENQUIRY_TO || site.email,
    replyTo: { name: e.name, address: e.email },
    subject: `Website enquiry: ${e.requirement} (${e.name.replace(/\s+/g, " ")})`,
    text: `Name: ${e.name}\nPhone: ${e.phone}\nEmail: ${e.email}\nRequirement: ${e.requirement}\n\n${e.message}\n\nReference: ${e.id}\nReceived: ${e.receivedAt}`,
  });
  return true;
}

export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (origin) {
    let ok = false;
    try { ok = new URL(origin).host === host; } catch {}
    if (!ok) return Response.json({ error: "This form only accepts enquiries from our website." }, { status: 403 });
  }

  const raw = await req.text();
  if (raw.length > 20_000) return Response.json({ error: "That message is too long." }, { status: 413 });

  let body: unknown;
  try { body = JSON.parse(raw); } catch { return Response.json({ error: "The form data could not be read." }, { status: 400 }); }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success)
    return Response.json({ error: "Check the highlighted fields.", fields: fieldErrors(parsed.error) }, { status: 422 });

  const { website, ...data } = parsed.data;
  if (website) return Response.json({ ok: true }); // Bot: accept quietly, keep nothing.

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (limited(ip))
    return Response.json({ error: "Too many enquiries from this connection. Try again in 10 minutes, or call us." }, { status: 429 });

  const entry: Entry = { id: randomUUID().slice(0, 8), receivedAt: new Date().toISOString(), ...data };
  const results = await Promise.allSettled([saveToLog(entry), sendEmail(entry)]);
  for (const r of results) if (r.status === "rejected") console.error("[enquiry] delivery failed:", r.reason);

  // Only report success if the enquiry actually reached somewhere.
  if (!results.some((r) => r.status === "fulfilled" && r.value))
    return Response.json({ error: "Your enquiry could not be sent. Call us or use WhatsApp instead." }, { status: 503 });

  return Response.json({ ok: true, reference: entry.id });
}
