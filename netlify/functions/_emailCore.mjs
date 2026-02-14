import nodemailer from 'nodemailer';

const REQUIRED_ENV = [
  'EMAIL_SMTP_USER',
  'EMAIL_SMTP_PASS',
  'ORDER_NOTIFICATION_EMAIL',
];

let cachedTransporter;

const getConfig = () => {
  const smtpUser = process.env.EMAIL_SMTP_USER;
  const smtpPass = process.env.EMAIL_SMTP_PASS;

  return {
    smtpHost: process.env.EMAIL_SMTP_HOST || 'smtp.gmail.com',
    smtpPort: Number(process.env.EMAIL_SMTP_PORT || 465),
    smtpSecure: (process.env.EMAIL_SMTP_SECURE || 'true').toLowerCase() === 'true',
    smtpUser,
    smtpPass,
    fromEmail: process.env.ORDER_FROM_EMAIL || smtpUser,
    toEmail: process.env.ORDER_NOTIFICATION_EMAIL,
    orderPrefix: process.env.ORDER_EMAIL_SUBJECT_PREFIX || '[Zest & Bloom]',
    contactPrefix: process.env.CONTACT_EMAIL_SUBJECT_PREFIX || '[Zest & Bloom Contact]',
  };
};

export const getMissingEnv = () => REQUIRED_ENV.filter((name) => !process.env[name]);

const getTransporter = () => {
  if (!cachedTransporter) {
    const cfg = getConfig();
    cachedTransporter = nodemailer.createTransport({
      host: cfg.smtpHost,
      port: cfg.smtpPort,
      secure: cfg.smtpSecure,
      auth: {
        user: cfg.smtpUser,
        pass: cfg.smtpPass,
      },
    });
  }

  return cachedTransporter;
};

const sanitizePhone = (value = '') => String(value).replace(/[^\d]/g, '');

const escapeHtml = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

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

const buildOrderMessage = (payload) => {
  const cfg = getConfig();
  const recipientName = String(payload.recipientName).trim();
  const recipientPhone = sanitizePhone(payload.recipientPhone);
  const orderId = String(payload.orderId).trim();
  const hostel = String(payload.hostel).trim();
  const room = String(payload.room).trim();
  const notes = String(payload.notes || '').trim() || 'None';
  const totalUGX = String(payload.totalUGX).trim();
  const itemSummary = payload.itemSummary || summarizeItems(payload.items);
  const createdAt = new Date().toISOString();

  const subject = `${cfg.orderPrefix} New Order ${orderId}`;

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

const buildContactMessage = (payload) => {
  const cfg = getConfig();
  const name = escapeHtml(String(payload.name || '').trim());
  const email = escapeHtml(String(payload.email || '').trim());
  const hostel = escapeHtml(String(payload.hostel || 'N/A').trim());
  const message = escapeHtml(String(payload.message || '').trim());
  const createdAt = new Date().toISOString();

  const subject = `${cfg.contactPrefix} message from ${name}`;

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

export const validateOrderPayload = (payload) => {
  const missing = [];
  if (!payload?.recipientName) missing.push('recipientName');
  if (!payload?.recipientPhone) missing.push('recipientPhone');
  if (!payload?.orderId) missing.push('orderId');
  if (!payload?.hostel) missing.push('hostel');
  if (!payload?.room) missing.push('room');
  if (!payload?.totalUGX) missing.push('totalUGX');
  return missing;
};

export const validateContactPayload = (payload) => {
  const missing = [];
  if (!payload?.name) missing.push('name');
  if (!payload?.email) missing.push('email');
  if (!payload?.message) missing.push('message');
  return missing;
};

export const sendOrderEmail = async (payload) => {
  const cfg = getConfig();
  const { subject, text, html } = buildOrderMessage(payload);
  const result = await getTransporter().sendMail({
    from: `"Zest & Bloom Orders" <${cfg.fromEmail}>`,
    to: cfg.toEmail,
    subject,
    text,
    html,
  });
  return result.messageId || null;
};

export const sendContactEmail = async (payload) => {
  const cfg = getConfig();
  const { subject, text, html } = buildContactMessage(payload);
  const result = await getTransporter().sendMail({
    from: `"Zest & Bloom Support" <${cfg.fromEmail}>`,
    to: cfg.toEmail,
    subject,
    text,
    html,
  });
  return result.messageId || null;
};

export const jsonResponse = (statusCode, payload) => ({
  statusCode,
  headers: {
    'Content-Type': 'application/json; charset=utf-8',
  },
  body: JSON.stringify(payload),
});

export const parseEventBody = (event) => {
  try {
    return event?.body ? JSON.parse(event.body) : {};
  } catch {
    throw new Error('Invalid JSON body.');
  }
};
