import nodemailer from "nodemailer";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeHeaderValue(value) {
  return String(value).replace(/[\r\n]+/g, " ").trim();
}

async function sendViaGmailWithFallback({ smtpUser, smtpPass, mailOptions }) {
  const configs = [
    {
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user: smtpUser, pass: smtpPass },
      connectionTimeout: 6000,
      greetingTimeout: 6000,
      socketTimeout: 8000,
      dnsTimeout: 4000,
    },
    {
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      requireTLS: true,
      auth: { user: smtpUser, pass: smtpPass },
      connectionTimeout: 5000,
      greetingTimeout: 5000,
      socketTimeout: 7000,
      dnsTimeout: 4000,
    },
  ];

  let lastError;
  for (const transportConfig of configs) {
    const transporter = nodemailer.createTransport(transportConfig);
    try {
      await transporter.sendMail(mailOptions);
      return;
    } catch (err) {
      lastError = err;
      const code = err?.code || "";
      const isNetworkIssue =
        code === "ETIMEDOUT" ||
        code === "ESOCKET" ||
        code === "ECONNREFUSED" ||
        code === "ENETUNREACH";
      if (!isNetworkIssue) {
        throw err;
      }
    }
  }
  throw lastError;
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "Method not allowed." });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ ok: false, error: "Invalid JSON payload." });
    }
  }

  if (!body || typeof body !== "object") {
    return res.status(400).json({ ok: false, error: "Invalid request payload." });
  }

  const { name = "", email = "", message = "", website = "", serviceInterest = "" } = body;

  // Silent honeypot drop for automated spam bots
  if (typeof website === "string" && website.trim().length > 0) {
    return res.status(200).json({ ok: true, message: "Inquiry received." });
  }

  const cleanName = sanitizeHeaderValue(typeof name === "string" ? name : "");
  const cleanEmail = sanitizeHeaderValue(typeof email === "string" ? email : "");
  const cleanMessage = typeof message === "string" ? message.trim() : "";
  const cleanService = sanitizeHeaderValue(
    typeof serviceInterest === "string" ? serviceInterest : ""
  );

  if (!cleanName) {
    return res.status(400).json({ ok: false, error: "Name is required." });
  }

  if (!EMAIL_PATTERN.test(cleanEmail)) {
    return res.status(400).json({ ok: false, error: "Please provide a valid email address." });
  }

  if (!cleanMessage) {
    return res.status(400).json({ ok: false, error: "Project description is required." });
  }

  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.replace(/\s+/g, "");
  const receiverEmail = process.env.RECEIVER_EMAIL?.trim();

  if (!smtpUser || !smtpPass || !receiverEmail) {
    console.error("Contact API misconfigured: missing SMTP environment variables.");
    return res.status(500).json({
      ok: false,
      error: "Email service is not configured yet. Please email directly.",
    });
  }

  try {
    const plainLines = [
      `New Project Inquiry from ${cleanName}`,
      "",
      `Name: ${cleanName}`,
      `Email: ${cleanEmail}`,
      cleanService ? `Service Focus: ${cleanService}` : null,
      "",
      "Project Description:",
      cleanMessage,
    ].filter((line) => line !== null);

    const htmlBody = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #18181b; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e4e4e7; border-radius: 12px;">
        <h2 style="margin: 0 0 16px; font-size: 20px; color: #09090b;">New Project Inquiry from ${escapeHtml(cleanName)}</h2>
        <p style="margin: 0 0 8px; font-size: 14px;"><strong>Name:</strong> ${escapeHtml(cleanName)}</p>
        <p style="margin: 0 0 8px; font-size: 14px;"><strong>Email:</strong> <a href="mailto:${escapeHtml(cleanEmail)}" style="color: #0284c7;">${escapeHtml(cleanEmail)}</a></p>
        ${cleanService ? `<p style="margin: 0 0 8px; font-size: 14px;"><strong>Service Focus:</strong> ${escapeHtml(cleanService)}</p>` : ""}
        <div style="margin-top: 20px; padding-top: 16px; border-top: 1px solid #e4e4e7;">
          <p style="margin: 0 0 8px; font-size: 13px; font-weight: 600; color: #52525b; text-transform: uppercase; letter-spacing: 0.04em;">Project Description</p>
          <p style="margin: 0; font-size: 15px; line-height: 1.6; white-space: pre-wrap; color: #18181b;">${escapeHtml(cleanMessage)}</p>
        </div>
      </div>
    `;

    await sendViaGmailWithFallback({
      smtpUser,
      smtpPass,
      mailOptions: {
        from: `"Portfolio Contact" <${smtpUser}>`,
        to: receiverEmail,
        replyTo: cleanEmail,
        subject: `New Project Inquiry from ${cleanName}`,
        text: plainLines.join("\n"),
        html: htmlBody,
      },
    });

    return res.status(200).json({
      ok: true,
      message: "Your inquiry has been sent. I respond within one business day.",
    });
  } catch (err) {
    console.error("Failed to send contact email:", err?.code || "", err?.message || err);
    return res.status(500).json({
      ok: false,
      error: "Failed to send inquiry right now. Please try again or email directly.",
    });
  }
}
