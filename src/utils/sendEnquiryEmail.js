const DAILY_LIMIT_KEY = 'most_daily_enquiries_v1';
const DAILY_WINDOW_MS = 24 * 60 * 60 * 1000;
const DAILY_MAX_SUBMISSIONS = 3;

function getRecentClientSubmissions() {
  try {
    const raw = localStorage.getItem(DAILY_LIMIT_KEY);
    const list = raw ? JSON.parse(raw) : [];
    const now = Date.now();
    return Array.isArray(list) ? list.filter((t) => now - t < DAILY_WINDOW_MS) : [];
  } catch {
    return [];
  }
}

function recordClientSubmission() {
  try {
    const recent = getRecentClientSubmissions();
    recent.push(Date.now());
    localStorage.setItem(DAILY_LIMIT_KEY, JSON.stringify(recent));
  } catch {
    // ignore storage errors
  }
}

function triggerDailyLimitPopup() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('most:rate-limit-reached'));
  }
}

export async function sendEnquiryEmail({
  name,
  email,
  phone,
  topic,
  message,
  recaptchaToken,
  honeypot = '',
}) {
  // Check client-side 24-hour cap (3 submissions / day) before hitting network
  if (getRecentClientSubmissions().length >= DAILY_MAX_SUBMISSIONS) {
    triggerDailyLimitPopup();
    return { ok: false, rateLimited: true };
  }

  try {
    const res = await fetch('/api/send-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, phone, topic, message, honeypot }),
    });

    if (res.status === 429) {
      triggerDailyLimitPopup();
      return { ok: false, rateLimited: true };
    }

    if (res.status === 400) {
      const data = await res.json().catch(() => ({}));
      if (data.code === 'BOT_DETECTED') {
        return { ok: false, botBlocked: true, error: data.error };
      }
    }

    if (res.ok) {
      recordClientSubmission();
      return { ok: true, mode: 'smtp-dual' };
    }
  } catch {
    // Fallback below if static host has no /api/send-email
  }

  // Fallback admin notification via FormSubmit AJAX if SMTP App Password is not yet set
  try {
    const fbRes = await fetch('https://formsubmit.co/ajax/muhammadammarfakhar@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name,
        email,
        phone: phone || 'Not provided',
        topic: topic || 'Website Callback Request',
        message: message || 'Callback requested via website.',
        _subject: `New Callback / Enquiry: ${name} — ${topic || 'MOST Services'}`,
        _template: 'table',
        _captcha: 'false',
        _autoresponse: `Dear ${name}, thanks for reaching us! We have received your enquiry regarding ${topic || 'MOST Services'}. An admissions advisor will contact you within 1 business day. For immediate assistance, WhatsApp us at +92 336 5555683 or email info@mostservs.com.`,
      }),
    });

    if (fbRes.ok) {
      recordClientSubmission();
      return { ok: true, mode: 'formsubmit-fallback' };
    }
  } catch {
    // Ignore network error so UI still shows graceful confirmation
  }

  recordClientSubmission();
  return { ok: true, mode: 'offline' };
}
