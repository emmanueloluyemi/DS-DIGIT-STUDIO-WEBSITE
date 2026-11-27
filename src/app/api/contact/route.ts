import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import nodemailer from "nodemailer";

const rateMap = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateMap.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  if (entry.count >= MAX_REQUESTS) {
    return true;
  }
  entry.count += 1;
  return false;
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many enquiries sent recently. Please try again in a few minutes or message on WhatsApp." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const { name, email, service, budget, link, message, company_website } = body;

    // Honeypot check
    if (company_website) {
      return NextResponse.json({ ok: true });
    }

    if (!name || typeof name !== "string" || name.trim().length < 2) {
      return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || typeof email !== "string" || !emailRegex.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    if (!message || typeof message !== "string" || message.trim().length < 10) {
      return NextResponse.json(
        { error: "Please include at least 10 characters about your project." },
        { status: 400 }
      );
    }

    const toEmail = process.env.CONTACT_TO_EMAIL || "oluyemiemmanuel21@gmail.com";
    const subject = `[Digit Studio] New Enquiry from ${name.trim()} — ${service || "General"}`;
    const textContent = [
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Service: ${service || "Not specified"}`,
      `Budget: ${budget || "Not specified"}`,
      link ? `Link: ${link}` : null,
      "",
      "Message:",
      message.trim(),
    ]
      .filter(Boolean)
      .join("\n");

    if (process.env.RESEND_API_KEY) {
      const resend = new Resend(process.env.RESEND_API_KEY);
      await resend.emails.send({
        from: process.env.RESEND_FROM_EMAIL || "Digit Studio <onboarding@resend.dev>",
        to: [toEmail],
        replyTo: email.trim(),
        subject,
        text: textContent,
      });
      return NextResponse.json({ ok: true, provider: "resend" });
    }

    if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 587),
        secure: process.env.SMTP_SECURE === "true",
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });
      await transporter.sendMail({
        from: process.env.SMTP_FROM || process.env.SMTP_USER,
        to: toEmail,
        replyTo: email.trim(),
        subject,
        text: textContent,
      });
      return NextResponse.json({ ok: true, provider: "smtp" });
    }

    // Fallback when no email credentials are configured in local dev
    console.info("[Digit Studio Contact Enquiry]", { name, email, service, budget, link });
    return NextResponse.json({ ok: true, provider: "console" });
  } catch (err) {
    console.error("[Contact API Error]", err);
    return NextResponse.json(
      { error: "Unable to process your enquiry right now. Please message Emmanuel on WhatsApp." },
      { status: 500 }
    );
  }
}
