import fs from 'fs';
import path from 'path';
import nodemailer from 'nodemailer';

// Per-IP daily rate limiter (max 3 submissions per 24 hours per IP)
const RATE_WINDOW_MS = 24 * 60 * 60 * 1000;
const RATE_MAX_REQUESTS = 3;
const rateBuckets = new Map();

function checkAndRecordRateLimit(ip) {
  const now = Date.now();
  const key = ip || 'unknown';
  const timestamps = (rateBuckets.get(key) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(key, timestamps);
    return true;
  }
  timestamps.push(now);
  rateBuckets.set(key, timestamps);
  return false;
}

async function validateRecaptcha(payload = {}, clientIp = '', env = {}) {
  if (payload.honeypot && String(payload.honeypot).trim() !== '') {
    return false;
  }

  const token = String(payload.recaptchaToken || '').trim();
  if (!token) {
    return false;
  }

  const secretKey = (env.RECAPTCHA_SECRET_KEY || '').trim();
  if (!secretKey) {
    // Allow Google's official dev test key locally until RECAPTCHA_SECRET_KEY is configured in .env
    return token.length > 10;
  }

  try {
    const params = new URLSearchParams({
      secret: secretKey,
      response: token,
    });
    if (clientIp && clientIp !== 'unknown' && clientIp !== 'local') {
      params.set('remoteip', clientIp);
    }

    const verifyRes = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: params.toString(),
    });
    const data = await verifyRes.json();
    if (!data?.success) return false;
    // For reCAPTCHA v3, also enforce human score threshold (>= 0.5)
    if (typeof data.score === 'number' && data.score < 0.5) return false;
    return true;
  } catch {
    return false;
  }
}

function loadDotEnv() {
  const envVars = { ...process.env };
  try {
    const envPath = path.resolve(process.cwd(), '.env');
    if (fs.existsSync(envPath)) {
      const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#')) continue;
        const eqIdx = trimmed.indexOf('=');
        if (eqIdx === -1) continue;
        const key = trimmed.slice(0, eqIdx).trim();
        const val = trimmed.slice(eqIdx + 1).trim().replace(/^['"]|['"]$/g, '');
        if (key) envVars[key] = val;
      }
    }
  } catch {
    // fallback to process.env
  }
  return envVars;
}

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function stripHeaderBreaks(str = '', maxLen = 200) {
  return String(str).replace(/[\r\n]+/g, ' ').trim().slice(0, maxLen);
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function sendDualEnquiryEmails(payload = {}, clientIp = 'unknown') {
  const env = loadDotEnv();

  if (payload.honeypot && String(payload.honeypot).trim() !== '') {
    const err = new Error('Blocked automated submission.');
    err.code = 'BOT_DETECTED';
    throw err;
  }

  if (checkAndRecordRateLimit(clientIp)) {
    const err = new Error(
      'Daily limit reached: maximum 3 enquiries per day allowed from the same IP. Please email us directly at info@mostservs.com.'
    );
    err.code = 'RATE_LIMITED';
    throw err;
  }

  const smtpHost = (env.SMTP_HOST || 'smtp.gmail.com').trim();
  const smtpPort = Number(env.SMTP_PORT || 465);
  const smtpSecure =
    env.SMTP_SECURE !== undefined && String(env.SMTP_SECURE).trim() !== ''
      ? String(env.SMTP_SECURE).trim().toLowerCase() === 'true'
      : smtpPort === 465;
  const smtpUser = (env.SMTP_USER || env.GMAIL_USER || '').trim();
  const smtpPass = (env.SMTP_PASS || env.GMAIL_APP_PASSWORD || '').trim();
  const fromEmail = (env.SMTP_FROM || smtpUser).trim();
  const adminEmail = (env.ADMIN_RECEIVER_EMAIL || smtpUser || 'muhammadammarfakhar@gmail.com').trim();

  if (!smtpUser || !smtpPass) {
    const err = new Error('SMTP_CREDENTIALS_MISSING');
    err.code = 'SMTP_CREDENTIALS_MISSING';
    throw err;
  }

  const name = stripHeaderBreaks(payload.name || 'Prospective Learner', 120);
  const email = stripHeaderBreaks(payload.email || '', 160);
  const phone = stripHeaderBreaks(payload.phone || 'Not provided', 40);
  const topic = stripHeaderBreaks(payload.topic || 'General Callback / Course Enquiry', 160);
  const message = String(payload.message || 'Callback requested via website form.').trim().slice(0, 2000);

  if (email && !EMAIL_REGEX.test(email)) {
    const err = new Error('Invalid email address format.');
    err.code = 'INVALID_EMAIL';
    throw err;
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

  // 1. Send full enquiry details to admin
  await transporter.sendMail({
    from: `"MOST Services Website" <${fromEmail}>`,
    to: adminEmail,
    replyTo: email || undefined,
    subject: `New Callback / Enquiry: ${name} — ${topic}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
        <div style="background: #070E1A; color: #ffffff; padding: 20px 24px;">
          <div style="font-size: 11px; text-transform: uppercase; letter-spacing: 1.5px; color: #0098D4; font-weight: bold;">MOST Services Pvt Ltd</div>
          <h2 style="margin: 6px 0 0; font-size: 20px;">New Website Callback / Enquiry</h2>
        </div>
        <div style="padding: 24px; background: #ffffff; color: #1e293b; font-size: 14px; line-height: 1.6;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 8px 0; font-weight: bold; width: 140px; color: #64748b;">Full Name:</td><td style="padding: 8px 0;">${escapeHtml(name)}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold; color: #64748b;">Email:</td><td style="padding: 8px 0;"><a href="mailto:${escapeHtml(email)}" style="color: #0F7BFF;">${escapeHtml(email)}</a></td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold; color: #64748b;">Phone:</td><td style="padding: 8px 0;">${escapeHtml(phone)}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold; color: #64748b;">Course / Topic:</td><td style="padding: 8px 0; font-weight: bold;">${escapeHtml(topic)}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold; color: #64748b; vertical-align: top;">Details:</td><td style="padding: 8px 0; white-space: pre-line;">${escapeHtml(message)}</td></tr>
          </table>
        </div>
      </div>
    `,
  });

  // 2. Send "Thanks for reaching us" confirmation email to the sender
  if (email) {
    await transporter.sendMail({
      from: `"MOST Services Pvt Ltd" <${fromEmail}>`,
      to: email,
      replyTo: adminEmail,
      subject: 'Thanks for reaching us — MOST Services Pvt Ltd',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
          <div style="background: #070E1A; color: #ffffff; padding: 22px 26px;">
            <div style="font-size: 11px; text-transform: uppercase; letter-spacing: 1.5px; color: #0098D4; font-weight: bold;">MOST Services Pvt Ltd</div>
            <h2 style="margin: 6px 0 0; font-size: 22px;">Thanks for reaching us!</h2>
          </div>
          <div style="padding: 26px; background: #ffffff; color: #334155; font-size: 14px; line-height: 1.7;">
            <p style="margin-top: 0;">Dear <strong>${escapeHtml(name)}</strong>,</p>
            <p>Thanks for reaching us! We have received your callback / enquiry request regarding <strong>${escapeHtml(topic)}</strong>.</p>
            <p>An admissions advisor from our Islamabad team will review your details and contact you within <strong>1 business day</strong>.</p>
            <div style="margin: 22px 0; padding: 16px; background: #f8fafc; border-left: 4px solid #0F7BFF; border-radius: 6px; font-size: 13px;">
              <strong>Need immediate assistance?</strong><br />
              WhatsApp: <a href="https://wa.me/923365555683" style="color: #0F7BFF; text-decoration: none;">+92 336 5555683</a><br />
              Email: <a href="mailto:info@mostservs.com" style="color: #0F7BFF; text-decoration: none;">info@mostservs.com</a><br />
              Headquarters: Suite 30, 3rd Floor, Twin City Plaza, I-8 Markaz, Islamabad
            </div>
            <p style="margin-bottom: 0; color: #64748b; font-size: 13px;">Warm regards,<br /><strong>Admissions &amp; Corporate Advisory Team</strong><br />MOST Services Pvt Ltd</p>
          </div>
        </div>
      `,
    });
  }

  return { ok: true };
}

// Vercel / Node Serverless Handler
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ ok: false, error: 'Method Not Allowed' }));
    return;
  }

  try {
    const clientIp =
      (req.headers['x-forwarded-for'] || '').split(',')[0].trim() ||
      req.socket?.remoteAddress ||
      'unknown';
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    await sendDualEnquiryEmails(body, clientIp);
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ ok: true }));
  } catch (err) {
    const status =
      err.code === 'RATE_LIMITED'
        ? 429
        : err.code === 'INVALID_EMAIL' || err.code === 'BOT_DETECTED'
        ? 400
        : err.code === 'GMAIL_APP_PASSWORD_MISSING' || err.code === 'SMTP_CREDENTIALS_MISSING'
        ? 503
        : 500;
    res.statusCode = status;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ ok: false, code: err.code || 'EMAIL_ERROR', error: err.message }));
  }
}
