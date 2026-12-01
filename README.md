# Akshara Sarees — frontend

Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 4, Framer Motion, Lucide, React Hook Form + Zod.
Frontend only: no backend, database, authentication or payments.

## Run locally

Requires Node.js 20 or newer.

    npm install
    npm run dev          # http://localhost:3000

Production:

    npm run build
    npm start

Other commands: `npm run typecheck`, `npm run check:images`.

## Before you launch

1. **WhatsApp number** and contact details: `src/data/settings.ts`. The number is a deliberate
   placeholder (`910000000000`), so WhatsApp links will not reach anyone until you change it.
2. **Photographs**: the demo uses free stock photos from Pexels and Unsplash, loaded from their servers.
   They were chosen from their written descriptions and have **not been visually reviewed**.
   Run `npm run check:images`, then open `/admin/photos` and check every picture. They are not
   photos of your stock, so replace them with your own (`src/data/images.ts`). Check each library's
   licence terms, especially for photos of identifiable people used commercially.
3. **Products and prices** (`src/data/products.ts`) are invented sample data.
4. **Testimonials** (`src/data/testimonials.ts`) are marked sample text. Replace or remove them.
5. **About page and benefit copy** is starter text. Confirm it is true for your business.
6. **/admin**: remove it, or protect it, before publishing.

## Important limits of this prototype

- `/admin` is **not secure**. There is no login.
- Admin edits are saved in localStorage, so they appear **only in the browser that made them**.
  Other visitors see the defaults in `src/data/`.
- Enquiries are logged only in the visitor's own browser. The business receives them through
  WhatsApp, and only after the visitor presses Send.
- Hidden prices are hidden from the interface, but the sample price data is still in the
  JavaScript sent to the browser. A backend must withhold confidential prices.
- Uploaded images are shrunk and stored in localStorage, which holds only a few megabytes.
- Products added in admin get a page, but it has a generic browser-tab title and returns
  HTTP 200 even after deletion, until a backend exists.

## Structure

    src/app          routes
    src/components   layout, home, products, enquiry, forms, admin, ui
    src/data         seed data, photos, business settings
    src/services     storage and product / category / enquiry / settings services
    src/hooks, context, lib, types, styles

## Adding a backend

UI components read through `useStore(...)` and write through the services in `src/services`.
Replace those implementations with API calls. Mutations in `catalog.ts` already return promises;
reads and the enquiry, bag and settings writes are synchronous, so they will need loading and
error handling when they become network calls.
