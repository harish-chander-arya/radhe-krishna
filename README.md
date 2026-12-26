# Pandit Radhe Krishna Shastri — static Next.js website

A complete, responsive, custom editorial website built using Next.js App Router, React, TypeScript, Tailwind CSS, Lucide icons and locally bundled fonts and WebP imagery. No WordPress or database is required.

## Run locally

Requires Node.js 20.9+ (Node 22 LTS recommended) and npm.

```bash
npm ci
npm run dev
```

Open http://localhost:3000. The first npm install may require internet access.

## Production build

```bash
npm run typecheck
npm run build
npm start
```

The build generates a complete static website in `out/`. The included `out/` folder is ready to preview or deploy. To preview it without rebuilding, run `npm ci` and `npm start`.

## Deploy to shared hosting / cPanel

1. Back up the existing website first.
2. Create a staging subdomain (for example, preview.yourdomain.com) or an empty document root.
3. Upload the **contents** of the `out/` directory, including `_next/`, `images/` and all page folders, to that document root.
4. Configure the host to serve index.html for folder URLs and 404.html for missing pages.
5. Review desktop and mobile, all contact information and services, then publish to the intended domain.

The export is configured for serving at the root of a domain/subdomain. For a subdirectory deployment, configure Next.js basePath and adjust root-relative image URLs before rebuilding. This is a standalone Next.js website, not an Elementor/WordPress theme. Do not overwrite an existing live WordPress document root unless you intend to replace that installation. It can coexist on a separate subdomain.

## Included routes

- Home, About, Puja Services (search and category filters), Astrology, Gallery with accessible lightbox, Contact, Booking, FAQs, Reviews, Privacy and Terms.
- 24 individual static service pages; generated from `lib/data.ts`.
- Custom 404 page, route metadata, locally bundled fonts, mobile navigation and mobile contact bar.

## How to edit

- `lib/data.ts`: business details, phones, WhatsApp destination, services, FAQs, gallery and Justdial link.
- `app/page.tsx`: homepage.
- `app/services/[slug]/page.tsx`: shared service detail template.
- `components/chrome.tsx`: header, footer, mobile navigation and WhatsApp button.
- `components/interactive.tsx`: service filters, booking form, gallery.
- `components/ui.tsx`: shared visual components.
- `app/globals.css`, `tailwind.config.ts`: visual system.
- `public/images/`: logo, favicon, illustrative photos.
- Run npm run build after changes to refresh out/.

## Booking behaviour

The website is static. The enquiry form validates required fields in the browser, then composes and opens a WhatsApp message for the configured number. The visitor must review and send the message; there is no automatic delivery, payment, appointment confirmation, booking database or email server. Confirm that the configured number is actually registered on WhatsApp and change it if needed. The telephone link is also available.

## Before going live

- Confirm the preferred brand name, phone numbers, WhatsApp number, address, consultation fee, experience/establishment year and Justdial rating.
- The prior Justdial catalog reported 36 entries but the entire catalogue was not exposed. This build uses 24 distinct services from the earlier conversation, including proposed astrology services. Confirm actual availability and add or remove services in lib/data.ts as needed. The route count reflects this curated catalogue, not a claim about the exact listing.
- Do not imply that illustrative photos depict Pandit Ji or real client events. Replace generated images with authentic, approved business photos when available.
- Reviews link to the public Justdial profile instead of inventing named reviews or quotations. Verify the displayed rating.
- Review site policies, booking terms and accessibility on your intended host. No legal policy review was performed.
- Add the final site domain to metadata/sitemap if desired before SEO submission.

## Assets

The logo is the transparent PNG previously supplied/generated in this conversation, resized for performance. Photographs in public/images/*.webp are original generated illustrative assets, cropped from a single 3x3 contact sheet and a separately generated high-resolution hero photograph. Generated with the built-in image generation tool: warm editorial Hindu temple havan, wedding mandap, Griha Pravesh kalash, Shiva abhishek, Satyanarayan altar, sacred fire, astrology still life, Durga worship, and sacred offerings. Hero prompt: anonymous traditional Indian priest performing a havan in a sandstone temple courtyard, warm natural light, documentary/editorial composition, no text or branding. No external image fetching is required during runtime.
