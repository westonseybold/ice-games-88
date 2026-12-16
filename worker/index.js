// Cloudflare Worker for the Ice Games 88 site.
// Serves the built site from dist/ and handles POST /api/quote, which emails
// quote requests through Cloudflare Email Service (the EMAIL binding).

const SITE_NAME = 'Ice Games 88';
const FROM_ADDRESS = 'quotes@icegames88.org';
// Where quote requests go. On the Workers Free plan, Cloudflare only sends to
// verified destination addresses (the inbox that contact@ forwards to), so set
// the QUOTE_TO secret to that inbox. Falls back to the public contact address.
const DEFAULT_TO = 'contact@icegames88.org';
// Reject forms filled in faster than a person could type them.
const MIN_FILL_MS = 3000;

const FIELDS = {
  firstName: { label: 'First name', max: 80, required: true },
  lastName: { label: 'Last name', max: 80, required: true },
  email: { label: 'Email', max: 200, required: true },
  phone: { label: 'Phone', max: 40, required: true },
  city: { label: 'City', max: 100, required: true },
  state: { label: 'State', max: 40, required: true },
  space: { label: 'Space details', max: 3000, required: true },
  message: { label: 'Additional info', max: 5000, required: false },
};

const EMAIL_RE = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]+$/;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/quote') {
      if (request.method !== 'POST') {
        return json({ ok: false, error: 'Method not allowed.' }, 405, { Allow: 'POST' });
      }
      return handleQuote(request, env);
    }
    return env.ASSETS.fetch(request);
  },
};

async function handleQuote(request, env) {
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: 'Invalid request.' }, 400);
  }
  if (!body || typeof body !== 'object') {
    return json({ ok: false, error: 'Invalid request.' }, 400);
  }

  // Spam guards: a hidden field people never see, and a minimum fill time.
  // Bots get a normal-looking success so they don't retry.
  const startedAt = Number(body.startedAt);
  if (body.website || !startedAt || Date.now() - startedAt < MIN_FILL_MS) {
    return json({ ok: true });
  }

  const data = {};
  for (const [key, rule] of Object.entries(FIELDS)) {
    const value = typeof body[key] === 'string' ? body[key].trim() : '';
    if (rule.required && !value) {
      return json({ ok: false, error: `Please fill in ${rule.label.toLowerCase()}.` }, 400);
    }
    if (value.length > rule.max) {
      return json({ ok: false, error: `${rule.label} is too long.` }, 400);
    }
    data[key] = value;
  }
  if (!EMAIL_RE.test(data.email)) {
    return json({ ok: false, error: 'Please enter a valid email address.' }, 400);
  }

  const name = `${data.firstName} ${data.lastName}`;
  try {
    await env.EMAIL.send({
      from: { email: FROM_ADDRESS, name: `${SITE_NAME} Website` },
      to: env.QUOTE_TO || DEFAULT_TO,
      replyTo: { email: data.email, name },
      subject: `Quote request from ${name} (${data.city}, ${data.state})`,
      text: renderText(data, name),
      html: renderHtml(data, name),
    });
  } catch (err) {
    console.error('Quote email failed:', err && err.code, err && err.message);
    return json(
      { ok: false, error: 'Sorry, your request could not be sent. Please call or email us instead.' },
      502
    );
  }
  return json({ ok: true });
}

function json(payload, status = 200, headers = {}) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...headers },
  });
}

function escapeHtml(s) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function digits(phone) {
  return phone.replace(/[^\d+]/g, '');
}

function renderText(d, name) {
  return [
    `New quote request from the ${SITE_NAME} website`,
    '',
    `Name: ${name}`,
    `Email: ${d.email}`,
    `Phone: ${d.phone}`,
    `Location: ${d.city}, ${d.state}`,
    '',
    'Space details:',
    d.space,
    '',
    'Additional info:',
    d.message || '(none)',
    '',
    `Reply to this email to answer ${d.firstName} directly.`,
  ].join('\n');
}

function renderHtml(d, name) {
  const e = escapeHtml;
  const row = (label, value) => `
          <tr>
            <td style="padding:8px 0;width:120px;color:#5b6b82;font-size:14px;vertical-align:top;">${label}</td>
            <td style="padding:8px 0;color:#0b1f3a;font-size:15px;vertical-align:top;">${value}</td>
          </tr>`;
  const block = (label, value) => `
        <h3 style="margin:24px 0 8px;font-size:13px;letter-spacing:.06em;text-transform:uppercase;color:#5b6b82;">${label}</h3>
        <div style="padding:14px 16px;background:#f3f7fb;border-radius:8px;color:#0b1f3a;font-size:15px;line-height:1.5;white-space:pre-wrap;">${value}</div>`;

  return `<!DOCTYPE html>
<html>
  <body style="margin:0;padding:24px 12px;background:#eef2f7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 2px 8px rgba(11,31,58,.08);">
      <div style="background:#0b1f3a;padding:20px 28px;">
        <div style="color:#8fd3ff;font-size:12px;letter-spacing:.1em;text-transform:uppercase;">${SITE_NAME}</div>
        <div style="color:#ffffff;font-size:22px;font-weight:700;margin-top:4px;">New quote request</div>
      </div>
      <div style="padding:24px 28px 28px;">
        <table role="presentation" style="width:100%;border-collapse:collapse;">${row('Name', e(name))}${row(
          'Email',
          `<a href="mailto:${e(d.email)}" style="color:#1673c7;">${e(d.email)}</a>`
        )}${row('Phone', `<a href="tel:${e(digits(d.phone))}" style="color:#1673c7;">${e(d.phone)}</a>`)}${row(
          'Location',
          `${e(d.city)}, ${e(d.state)}`
        )}
        </table>${block('Space details', e(d.space))}${block(
          'Additional info',
          d.message ? e(d.message) : '<span style="color:#8a99ad;">(none)</span>'
        )}
        <p style="margin:24px 0 0;color:#5b6b82;font-size:13px;">Reply to this email to answer ${e(d.firstName)} directly.</p>
      </div>
    </div>
  </body>
</html>`;
}
