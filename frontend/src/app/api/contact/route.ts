import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

interface ContactPayload {
  name?: string;
  email?: string;
  company?: string;
  roleType?: string;
  message?: string;
  website?: string; // Honeypot field
}

const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 5;
const rateLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLog.get(ip) ?? []).filter(
    (t) => now - t < RATE_WINDOW_MS
  );
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateLog.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLog.set(ip, timestamps);
  return false;
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function stripHeaderControl(input: string): string {
  return input.replace(/[\r\n"]/g, " ").trim();
}

function isValidEmail(email: string): boolean {
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  try {
    const clientIp =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a minute before trying again." },
        { status: 429 }
      );
    }

    const body = (await request.json()) as ContactPayload;

    // Silent honeypot check for bots
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true, message: "Message received." });
    }

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const company =
      typeof body.company === "string" && body.company.trim()
        ? body.company.trim()
        : "Not specified";
    const roleType =
      typeof body.roleType === "string" && body.roleType.trim()
        ? body.roleType.trim()
        : "Full-Stack Developer";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (name.length < 2 || name.length > 100) {
      return NextResponse.json(
        { error: "Please enter a valid name (2–100 characters)." },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: "Please enter a valid work or personal email address." },
        { status: 400 }
      );
    }

    if (company.length > 120 || roleType.length > 100) {
      return NextResponse.json(
        { error: "Company or role text exceeds maximum allowed length." },
        { status: 400 }
      );
    }

    if (message.length < 10 || message.length > 4000) {
      return NextResponse.json(
        { error: "Please include a brief note (10–4000 characters)." },
        { status: 400 }
      );
    }

    const receiverEmail =
      process.env.CONTACT_RECEIVER_EMAIL || "vkmakvana.dev@gmail.com";
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
    const smtpPort = Number(process.env.SMTP_PORT || "465");
    const smtpSecure = process.env.SMTP_SECURE !== "false";

    const mailtoSubject = encodeURIComponent(
      `[Portfolio] ${roleType} — ${name}${company !== "Not specified" ? ` (${company})` : ""}`
    );
    const mailtoBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nCompany: ${company}\nInquiry: ${roleType}\n\nMessage:\n${message}`
    );
    const mailtoUrl = `mailto:${receiverEmail}?subject=${mailtoSubject}&body=${mailtoBody}`;

    // Optional forwarding to Express backend if configured with an http(s) origin
    const backendUrl = process.env.BACKEND_API_URL;
    if (backendUrl && /^https?:\/\//i.test(backendUrl)) {
      fetch(`${backendUrl.replace(/\/$/, "")}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(5000),
        body: JSON.stringify({
          name,
          email,
          subject: `${roleType} (${company})`,
          message,
        }),
      }).catch(() => {
        // Non-blocking persistence
      });
    }

    if (!smtpUser || !smtpPass) {
      return NextResponse.json(
        {
          ok: false,
          fallbackMailto: true,
          mailtoUrl,
          message:
            "SMTP is not configured on this environment yet. Use the instant email button below or write directly to vkmakvana.dev@gmail.com.",
        },
        { status: 200 }
      );
    }

    const safeFromName = stripHeaderControl(name);
    const safeRoleSubject = stripHeaderControl(roleType);

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: `"${safeFromName} via Portfolio" <${smtpUser}>`,
      to: receiverEmail,
      replyTo: email,
      subject: `[Portfolio Inquiry] ${safeRoleSubject} — ${safeFromName}`,
      text: `Name: ${name}\nEmail: ${email}\nCompany: ${company}\nInquiry: ${roleType}\n\n${message}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #231f1d; color: #f8f5ef; padding: 28px; border-radius: 14px; border: 1px solid #c48f36;">
          <p style="margin: 0 0 8px; color: #d9ad5b; font-size: 12px; letter-spacing: 0.14em; text-transform: uppercase;">Portfolio Inquiry • Vinay Kumar Makvana</p>
          <h2 style="margin: 0 0 18px; color: #f8f5ef; font-size: 20px;">${escapeHtml(roleType)}</h2>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 18px;">
            <tr><td style="padding: 6px 0; color: #cfc6ba; width: 100px;"><strong>Name</strong></td><td>${escapeHtml(name)}</td></tr>
            <tr><td style="padding: 6px 0; color: #cfc6ba;"><strong>Email</strong></td><td><a href="mailto:${escapeHtml(email)}" style="color: #d9ad5b;">${escapeHtml(email)}</a></td></tr>
            <tr><td style="padding: 6px 0; color: #cfc6ba;"><strong>Company</strong></td><td>${escapeHtml(company)}</td></tr>
          </table>
          <div style="background: #181514; padding: 16px; border-radius: 10px; border-left: 3px solid #c48f36;">
            <p style="margin: 0; white-space: pre-wrap; line-height: 1.6;">${escapeHtml(message)}</p>
          </div>
        </div>
      `,
    });

    return NextResponse.json({
      ok: true,
      message: "Message sent! Vinay will reply within 24 hours.",
    });
  } catch (error) {
    console.error(
      "Contact route error:",
      error instanceof Error ? error.message : "Unknown error"
    );
    return NextResponse.json(
      {
        error:
          "Unable to send right now. Please email vkmakvana.dev@gmail.com directly.",
      },
      { status: 500 }
    );
  }
}
