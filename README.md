# Waseel 360 — Landing Page

A clean, responsive landing page built with Next.js 16 (App Router) and Tailwind CSS.

## Project structure

```
waseel-360/
├── app/
│   ├── layout.jsx      # Root layout, loads Poppins & Roboto fonts
│   ├── page.jsx        # Home page — assembles all sections
│   └── globals.css     # Tailwind directives + base styles
├── components/
│   ├── Navbar.jsx       # Logo + responsive menu
│   ├── Hero.jsx         # Headline, CTA, and "360 orbit" graphic
│   ├── Features.jsx     # 4 feature cards
│   ├── About.jsx        # About section with image
│   └── Footer.jsx       # Footer with links
├── tailwind.config.js   # Custom colors, fonts, shadows
├── postcss.config.js
├── next.config.js
└── package.json
```

## Getting started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Design notes

- **Colors**: Indigo (`#4338CA`) paired with teal (`#0EA5A4`) — a "connection" gradient that runs through buttons, icons, and the hero graphic.
- **Fonts**: Poppins for headings, Roboto for body text (loaded via `next/font/google`).
- **Signature element**: The hero's "360 orbit" graphic — a hub-and-spoke SVG diagram showing Sales, Service, Support, Insights, and Team connected around a central "360" hub, representing what Waseel 360 does.
- All components are simple functional components with no external state management or backend — easy to read and extend.

## Customizing

- Update copy directly inside each file in `components/`.
- Update colors in `tailwind.config.js` under `theme.extend.colors`.
- Replace the About section image by swapping the `src` URL in `components/About.jsx` (or add your own image to `public/` and reference it locally).
