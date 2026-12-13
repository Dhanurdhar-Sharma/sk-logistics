# Indian Commercial Transportation & Fleet Catalog Website

A static, SEO-focused commercial truck, tempo, and cargo logistics platform built with **Astro**, **TypeScript**, **Tailwind CSS**, **React Islands**, and **Lucide Icons**, configured for **GitHub Pages** deployment.

## Features

- **Home & Smart Vehicle Finder**: Hero search by category, required payload capacity, pickup city, and destination city.
- **Interactive Vehicle Catalog (`/vehicles`)**: Multi-facet filtering (category, payload capacity, vehicle length, body type, pickup hub, destination coverage, cargo suitability), sorting, mobile filter drawer, and up-to-3 side-by-side **Vehicle Comparison**.
- **Static SEO Pages**: Dedicated pages for every vehicle (`/vehicles/[slug]`), category (`/vehicles/mini-trucks`, `/vehicles/14-feet-eicher-truck`, etc.), service (`/services/goods-transportation`, etc.), location hub (`/locations/[slug]`), and transport guide (`/blog/[slug]`).
- **Lead Generation**: Validated Indian mobile number enquiry form (ready for Formspree / Web3Forms with honest unconfigured fallback) plus dynamic pre-filled **WhatsApp** and click-to-call actions.
- **Technical SEO & Performance**: Unique meta tags, canonical URLs, Open Graph, Twitter cards, JSON-LD (`Organization`, `LocalBusiness`, `Service`, `Product`, `BreadcrumbList`, `Article`), automatic XML sitemap (`@astrojs/sitemap`), `robots.txt`, and WebP image optimization via Sharp.

## Project Structure

```text
src/
  assets/images/     # Local vehicle & highway photography optimized to WebP at build time
  components/        # Astro UI components & React interactive islands (.tsx)
  data/              # Centralized company, vehicle, category, service, location, blog data
  layouts/           # MainLayout & VehicleLayout with SEO/schema injection
  pages/             # Static file-based routes + dynamic getStaticPaths() generators
  styles/global.css  # Tailwind CSS v4 theme tokens & surface utilities
  utils/             # Path base helpers, WhatsApp builder, filters, SEO schema builders, media map
```

## Configuration Before Go-Live

1. **Company Details & Placeholders (`src/data/company.ts`)**:
   - Update `COMPANY.name`, `COMPANY.contact.phoneDisplay`, `phoneHref`, `whatsappNumber`, `email`, `address`, `registration.gstin`, and set `isPlaceholderProfile: false`.
   - Replace placeholder items in `COMPANY.testimonials` with verified client reviews.
2. **Quote Storage & Password-Protected Admin Panel (`/admin`)**:
   - Create a free Supabase project and run [`supabase/schema.sql`](supabase/schema.sql) in the Supabase SQL Editor (creates the `enquiries` table with Row-Level Security so visitors can only `INSERT` and only authenticated admin users can `SELECT`/`UPDATE`/`DELETE`).
   - In Supabase **Authentication → Providers → Email**, turn **OFF** public sign-ups, then create your admin account manually in **Authentication → Users → Add user**.
   - Provide `PUBLIC_SUPABASE_URL` and `PUBLIC_SUPABASE_ANON_KEY` in `.env` (for local builds), GitHub Repository **Settings → Secrets and variables → Actions → Variables** (for GitHub Pages), or in `src/data/company.ts`.
   - Alternatively, you can configure Formspree/Web3Forms under `COMPANY.forms` in `src/data/company.ts`.
3. **Adding Vehicles (`src/data/vehicles.ts`)**:
   - Append a new entry to `VEHICLES` with a unique `slug`. Static pages and catalog filters automatically include it at build time.

## Commands

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Run astro check (TypeScript) and build static site into ./dist
npm run preview  # Preview built static site locally
```

## GitHub Pages Deployment

The included `.github/workflows/deploy.yml` workflow automatically builds and deploys on pushes to `main`:
- Uses `actions/configure-pages@v5` to dynamically inject `SITE_URL` and `BASE_PATH`, ensuring internal links, sitemaps, and assets work on both `https://<user>.github.io/<repo>/` project URLs and custom domains.
- In GitHub repository **Settings → Pages**, set **Source** to **GitHub Actions**.
- Update `public/robots.txt` with your final domain's `sitemap-index.xml` URL before launch.
