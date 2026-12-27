# DigitalXAbhi — Next.js conversion

This project converts the supplied standalone HTML landing page into a Next.js App Router application.

## Requirements
- Node.js 20.9 or newer
- npm

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Production build
```bash
npm run build
npm start
```

## Project structure
```text
digitalxabhi-nextjs/
├── app/
│   ├── globals.css
│   ├── layout.jsx
│   └── page.jsx
├── package.json
└── README.md
```

## Before publishing
Update the placeholder WhatsApp number, email address and Calendly URL in `app/page.jsx`.
The portfolio link and campaign figures are retained from the source HTML. Validate campaign figures with final client reports before publishing externally.
