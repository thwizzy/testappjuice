<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Zest & Bloom App

This project includes:
- Vite + React storefront
- Checkout flow that sends order summary email notifications to your inbox via Gmail SMTP

## Prerequisites

- Node.js 20+
- Gmail account
- Gmail App Password (recommended)

## 1. Install

```bash
npm install
```

## 2. Configure env vars

Copy `.env.example` to `.env.local` and fill in values:

```bash
cp .env.example .env.local
```

Required email vars:
- `EMAIL_SMTP_USER`: Gmail address used for SMTP auth
- `EMAIL_SMTP_PASS`: Gmail app password
- `ORDER_NOTIFICATION_EMAIL`: your inbox to receive order summaries

Common defaults already set:
- `EMAIL_SMTP_HOST=smtp.gmail.com`
- `EMAIL_SMTP_PORT=465`
- `EMAIL_SMTP_SECURE=true`
- `EMAIL_SERVER_PORT=8787`

## 3. Run locally

```bash
npm run dev
```

`npm run dev` starts both:
- Frontend (Vite)
- Backend API (`/api/email/order-confirmation`)

The backend also exposes `/api/email/contact`, so the contact form itself posts to Gmail without leaving the site.

## 4. Deploy on Netlify

This repo is configured for Netlify Functions through `netlify.toml`.

- Build command: `npm run build`
- Publish directory: `dist`
- Functions directory: `netlify/functions`

API routes are mapped automatically:
- `/api/health` -> Netlify function
- `/api/email/order-confirmation` -> Netlify function
- `/api/email/contact` -> Netlify function

### Netlify environment variables

In Netlify Site Settings -> Environment Variables, add the same keys you use locally:

- `EMAIL_SMTP_HOST`
- `EMAIL_SMTP_PORT`
- `EMAIL_SMTP_SECURE`
- `EMAIL_SMTP_USER`
- `EMAIL_SMTP_PASS`
- `ORDER_NOTIFICATION_EMAIL`
- `ORDER_FROM_EMAIL`
- `ORDER_EMAIL_SUBJECT_PREFIX`
- `CONTACT_EMAIL_SUBJECT_PREFIX`

## Notes

- The customer stays on the website.
- After order confirmation, backend sends an email with order details to your configured inbox.
- Contact form submissions are also emailed to your configured inbox.
- Phone numbers are captured in checkout and included in the order summary.
