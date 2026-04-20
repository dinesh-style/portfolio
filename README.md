# educationcare.in Portfolio

A modern, responsive admissions consultancy website built with React, Tailwind CSS, Framer Motion, and an Express API for scholarship form delivery.

## Stack

- React + Vite
- Tailwind CSS
- Framer Motion
- Express API
- Nodemailer for email delivery
- Google Sheets API for lead capture

## Run locally

```bash
npm install
npm run dev
```

This starts:

- Frontend: `http://localhost:5173`
- API: `http://localhost:8787`

## Production build

```bash
npm run build
npm start
```

## Environment setup

Copy `.env.example` to `.env` and fill in:

- public contact details (`VITE_*`)
- SMTP credentials for `educationcare@gmail.com`
- Google Sheets service account credentials

The scholarship form posts to `/api/inquiry` and is designed to:

1. Email the inquiry to `educationcare@gmail.com`
2. Append the inquiry into a Google Sheet

## Notes

- The two provided brand images are already wired into the UI.
- Phone, WhatsApp, and location are environment-driven so you can swap them without editing components.
