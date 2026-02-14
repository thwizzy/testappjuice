import http from 'node:http';
import { URL } from 'node:url';
import nodemailer from 'nodemailer';

const PORT = Number(process.env.EMAIL_SERVER_PORT || 8787);
const SMTP_HOST = process.env.EMAIL_SMTP_HOST || 'smtp.gmail.com';
const SMTP_PORT = Number(process.env.EMAIL_SMTP_PORT || 465);
const SMTP_SECURE = (process.env.EMAIL_SMTP_SECURE || 'true').toLowerCase() === 'true';
const SMTP_USER = process.env.EMAIL_SMTP_USER;
const SMTP_PASS = process.env.EMAIL_SMTP_PASS;
const FROM_EMAIL = process.env.ORDER_FROM_EMAIL || SMTP_USER;
const TO_EMAIL = process.env.ORDER_NOTIFICATION_EMAIL;
const SUBJECT_PREFIX = process.env.ORDER_EMAIL_SUBJECT_PREFIX || '[Zest & Bloom]';
const CONTACT_EMAIL_SUBJECT_PREFIX = process.env.CONTACT_EMAIL_SUBJECT_PREFIX || '[Zest & Bloom Contact]';

const REQUIRED_ENV = [
  'EMAIL_SMTP_USER',
  'EMAIL_SMTP_PASS',
  'ORDER_NOTIFICATION_EMAIL',
];

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

const transporter = nodemailer.createTransport({
  host: SMTP_HOST,
  port: SMTP_PORT,
  secure: SMTP_SECURE,
  auth: {
    user: SMTP_USER,
    pass: SMTP_PASS,
  },
});

const readJsonBody = async (req) => {
  let body = '';
  for await (const chunk of req) {
    body += chunk;
  }

  if (!body) {
    return {};
  }

  return JSON.parse(body);
};

const writeJson = (res, statusCode, payload) => {
  res.writeHead(statusCode, {
    ...corsHeaders,
    'Content-Type': 'application/json; charset=utf-8',
  });
  res.end(JSON.stringify(payload));
};

const sanitizePhone = (value = '') => String(value).replace(/[^\d]/g, '');

const summarizeItems = (items = []) => {
  if (!Array.isArray(items) || items.length === 0) {
    return 'Juice order';
  }

  return items
    .slice(0, 8)
    .map((item) => {
      const qty = Number(item.quantity || 0) || 1;
      const name = String(item.name || 'Item').trim();
      const lineTotal = item.lineTotalUGX ? ` (${String(item.lineTotalUGX).trim()})` : '';
      return `${qty}x ${name}${lineTotal}`;
    })
    .join(', ');
};

const validateOrderPayload = (payload) => {
  const missingFields = [];

  if (!payload?.recipientName) missingFields.push('recipientName');
  if (!payload?.recipientPhone) missingFields.push('recipientPhone');
  if (!payload?.orderId) missingFields.push('orderId');
  if (!payload?.hostel) missingFields.push('hostel');
  if (!payload?.room) missingFields.push('room');
  if (!payload?.totalUGX) missingFields.push('totalUGX');

  return missingFields;
};

const validateContactPayload = (payload) => {
  const fields = [];
  if (!payload?.name) fields.push('name');
  if (!payload?.email) fields.push('email');
  if (!payload?.message) fields.push('message');
  return fields;
};

const escapeHtml = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const buildOrderEmail = (payload) => {
  const recipientName = String(payload.recipientName).trim();
  const recipientPhone = sanitizePhone(payload.recipientPhone);
  const orderId = String(payload.orderId).trim();
  const hostel = String(payload.hostel).trim();
  const room = String(payload.room).trim();
  const notes = String(payload.notes || '').trim() || 'None';
  const totalUGX = String(payload.totalUGX).trim();
  const itemSummary = payload.itemSummary || summarizeItems(payload.items);
  const createdAt = new Date().toISOString();

  const subject = `${SUBJECT_PREFIX} New Order ${orderId}`;

  const text = [
    'New order received.',
    '',
    `Order ID: ${orderId}`,
    `Customer: ${recipientName}`,
    `Phone: +${recipientPhone}`,
    `Delivery: ${hostel} / Room ${room}`,
    `Total: ${totalUGX}`,
    `Items: ${itemSummary}`,
    `Notes: ${notes}`,
    `Created At: ${createdAt}`,
  ].join('\n');

  const html = `
    <div style="font-family:Arial,sans-serif;line-height:1.5;color:#1f2937;">
      <h2 style="margin:0 0 12px;">New Order Received</h2>
      <p style="margin:0 0 14px;">A customer confirmed an order on the website.</p>
      <table style="border-collapse:collapse;">
        <tr><td style="padding:4px 12px 4px 0;"><strong>Order ID</strong></td><td>${escapeHtml(orderId)}</td></tr>
        <tr><td style="padding:4px 12px 4px 0;"><strong>Customer</strong></td><td>${escapeHtml(recipientName)}</td></tr>
        <tr><td style="padding:4px 12px 4px 0;"><strong>Phone</strong></td><td>+${escapeHtml(recipientPhone)}</td></tr>
        <tr><td style="padding:4px 12px 4px 0;"><strong>Delivery</strong></td><td>${escapeHtml(hostel)} / Room ${escapeHtml(room)}</td></tr>
        <tr><td style="padding:4px 12px 4px 0;"><strong>Total</strong></td><td>${escapeHtml(totalUGX)}</td></tr>
        <tr><td style="padding:4px 12px 4px 0;"><strong>Items</strong></td><td>${escapeHtml(itemSummary)}</td></tr>
        <tr><td style="padding:4px 12px 4px 0;"><strong>Notes</strong></td><td>${escapeHtml(notes)}</td></tr>
        <tr><td style="padding:4px 12px 4px 0;"><strong>Created</strong></td><td>${escapeHtml(createdAt)}</td></tr>
      </table>
    </div>
  `;

  return { subject, text, html };
};

const buildContactEmail = (payload) => {
  const name = escapeHtml(String(payload.name || '').trim());
  const email = escapeHtml(String(payload.email || '').trim());
  const hostel = escapeHtml(String(payload.hostel || 'N/A').trim());
  const message = escapeHtml(String(payload.message || '').trim());
  const createdAt = new Date().toISOString();

  const subject = `${CONTACT_EMAIL_SUBJECT_PREFIX} message from ${name}`;

  const text = [
    'New contact message received.',
    '',
    `Name: ${name}`,
    `Email: ${email}`,
    `Hostel: ${hostel}`,
    `Message: ${message}`,
    `Created At: ${createdAt}`,
  ].join('\n');

  const html = `
    <div style="font-family:Arial,sans-serif;line-height:1.5;color:#1f2937;">
      <h2 style="margin:0 0 12px;">New Contact Message</h2>
      <p style="margin:0 0 14px;">Visitor reached your contact form.</p>
      <table style="border-collapse:collapse;">
        <tr><td style="padding:4px 12px 4px 0;"><strong>Name</strong></td><td>${name}</td></tr>
        <tr><td style="padding:4px 12px 4px 0;"><strong>Email</strong></td><td>${email}</td></tr>
        <tr><td style="padding:4px 12px 4px 0;"><strong>Hostel</strong></td><td>${hostel}</td></tr>
        <tr><td style="padding:4px 12px 4px 0;"><strong>Message</strong></td><td>${message}</td></tr>
        <tr><td style="padding:4px 12px 4px 0;"><strong>Created</strong></td><td>${createdAt}</td></tr>
      </table>
    </div>
  `;

  return { subject, text, html };
};

const server = http.createServer(async (req, res) => {
  if (!req.url) {
    writeJson(res, 400, { ok: false, error: 'Invalid request URL.' });
    return;
  }

  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);

  if (req.method === 'OPTIONS') {
    res.writeHead(204, corsHeaders);
    res.end();
    return;
  }

  if (req.method === 'GET' && url.pathname === '/api/health') {
    writeJson(res, 200, {
      ok: true,
      service: 'email-order-api',
      timestamp: new Date().toISOString(),
    });
    return;
  }

  if (req.method === 'POST' && url.pathname === '/api/email/order-confirmation') {
    const missingEnv = REQUIRED_ENV.filter((name) => !process.env[name]);
    if (missingEnv.length > 0) {
      writeJson(res, 500, {
        ok: false,
        error: `Missing email env vars: ${missingEnv.join(', ')}`,
      });
      return;
    }

    let payload;
    try {
      payload = await readJsonBody(req);
    } catch {
      writeJson(res, 400, { ok: false, error: 'Invalid JSON body.' });
      return;
    }

    const missingFields = validateOrderPayload(payload);
    if (missingFields.length > 0) {
      writeJson(res, 400, {
        ok: false,
        error: `Missing required fields: ${missingFields.join(', ')}`,
      });
      return;
    }

    const { subject, text, html } = buildOrderEmail(payload);

    try {
      const mailResult = await transporter.sendMail({
        from: `"Zest & Bloom Orders" <${FROM_EMAIL}>`,
        to: TO_EMAIL,
        subject,
        text,
        html,
      });

      writeJson(res, 200, {
        ok: true,
        messageId: mailResult.messageId || null,
      });
    } catch (error) {
      writeJson(res, 502, {
        ok: false,
        error: 'Failed to send order email.',
        details: error instanceof Error ? error.message : 'Unknown error',
      });
    }

    return;
  }

  if (req.method === 'POST' && url.pathname === '/api/email/contact') {
    const missingEnv = REQUIRED_ENV.filter((name) => !process.env[name]);
    if (missingEnv.length > 0) {
      writeJson(res, 500, {
        ok: false,
        error: `Missing email env vars: ${missingEnv.join(', ')}`,
      });
      return;
    }

    let payload;
    try {
      payload = await readJsonBody(req);
    } catch {
      writeJson(res, 400, { ok: false, error: 'Invalid JSON body.' });
      return;
    }

    const missingFields = validateContactPayload(payload);
    if (missingFields.length > 0) {
      writeJson(res, 400, {
        ok: false,
        error: `Missing required fields: ${missingFields.join(', ')}`,
      });
      return;
    }

    const { subject, text, html } = buildContactEmail(payload);

    try {
      const mailResult = await transporter.sendMail({
        from: `"Zest & Bloom Support" <${FROM_EMAIL}>`,
        to: TO_EMAIL,
        subject,
        text,
        html,
      });

      writeJson(res, 200, {
        ok: true,
        messageId: mailResult.messageId || null,
      });
    } catch (error) {
      writeJson(res, 502, {
        ok: false,
        error: 'Failed to send contact email.',
        details: error instanceof Error ? error.message : 'Unknown error',
      });
    }

    return;
  }

  writeJson(res, 404, { ok: false, error: 'Endpoint not found.' });
});

server.listen(PORT, () => {
  console.log(`[email-api] listening on http://localhost:${PORT}`);
});
