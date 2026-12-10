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

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    // Silent honeypot check for bots
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true, message: "Message received." });
    }

    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim();
    const company = (body.company ?? "Not specified").trim();
    const roleType = (body.roleType ?? "Full-Stack Role").trim();
    const message = (body.message ?? "").trim();

    if (name.length < 2) {
      return NextResponse.json(
        { error: "Please enter your name (at least 2 characters)." },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: "Please enter a valid work or personal email address." },
        { status: 400 }
      );
    }

    if (message.length < 10) {
      return NextResponse.json(
        { error: "Please include a brief note (at least 10 characters)." },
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

    // Optional forwarding to Express backend if configured
    const backendUrl = process.env.BACKEND_API_URL;
    if (backendUrl) {
      fetch(`${backendUrl.replace(/\/$/, "")}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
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
      from: `"${name} via Portfolio" <${smtpUser}>`,
      to: receiverEmail,
      replyTo: email,
      subject: `[Portfolio Inquiry] ${roleType} — ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nCompany: ${company}\nInquiry: ${roleType}\n\n${message}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0e1310; color: #f4f1ea; padding: 28px; border-radius: 14px; border: 1px solid #3b4d42;">
          <p style="margin: 0 0 8px; color: #d4af37; font-size: 12px; letter-spacing: 0.14em; text-transform: uppercase;">Portfolio Inquiry • Vinay Kumar Makvana</p>
          <h2 style="margin: 0 0 18px; color: #f4f1ea; font-size: 20px;">${escapeHtml(roleType)}</h2>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 18px;">
            <tr><td style="padding: 6px 0; color: #b2bfb6; width: 100px;"><strong>Name</strong></td><td>${escapeHtml(name)}</td></tr>
            <tr><td style="padding: 6px 0; color: #b2bfb6;"><strong>Email</strong></td><td><a href="mailto:${escapeHtml(email)}" style="color: #d4af37;">${escapeHtml(email)}</a></td></tr>
            <tr><td style="padding: 6px 0; color: #b2bfb6;"><strong>Company</strong></td><td>${escapeHtml(company)}</td></tr>
          </table>
          <div style="background: #18241e; padding: 16px; border-radius: 10px; border-left: 3px solid #d4af37;">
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
    console.error("Contact route error:", error);
    return NextResponse.json(
      {
        error:
          "Unable to send right now. Please email vkmakvana.dev@gmail.com directly.",
      },
      { status: 500 }
    );
  }
}
