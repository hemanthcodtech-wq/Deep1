# DeepCleaningCare – Premium Deep Cleaning Website

**Tagline:** *A deeper clean. A healthier space.*

A modern, responsive, SEO-ready React + Vite web application for **DeepCleaningCare**, covering Residential, Commercial, Industrial, and Healthcare deep cleaning services.

---

## Tech Stack

- **React 19** + **Vite**
- **React Router DOM** (client-side routing, lazy-loaded route splitting, dynamic service & blog details, custom 404)
- **Tailwind CSS v4**
- **Framer Motion** (page transitions, scroll reveals, FAQ accordions, splash screen)
- **GSAP + ScrollTrigger** (hero image parallax & scroll-driven process timeline)
- **Lenis** (smooth scrolling synchronized with ScrollTrigger, disabled for `prefers-reduced-motion`)
- **Swiper.js** (responsive customer reviews carousel)
- **React Hook Form + Zod** (form handling, Indian mobile validation, spam honeypot, sanitisation)
- **React Hot Toast** (notifications)
- **React Helmet Async** (per-page SEO tags, canonical URLs, Open Graph, and JSON-LD structured data)
- **Lucide React** (icons)

---

## Project Structure

```text
├── public/
│   ├── images/              # Optimized WebP cleaning photography & comparison previews
│   ├── _redirects           # Netlify / Cloudflare Pages SPA fallback rewrite
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── api/enquiryApi.js    # Configurable backend integration (VITE_API_BASE_URL)
│   ├── assets/logo.png      # Brand logo
│   ├── components/
│   │   ├── animations/      # Reveal, StaggerContainer, PageTransition, SmoothScroll, MagneticButton
│   │   ├── blog/
│   │   ├── common/          # Navbar, Footer, Breadcrumbs, SplashScreen, ScrollToTop, CustomCursor, etc.
│   │   ├── forms/           # EnquiryForm with Zod validation
│   │   ├── home/            # Hero, ServiceHighlights, About, WhyChooseUs, BeforeAfter, Process, etc.
│   │   └── services/        # ServiceCard
│   ├── config/business.js   # Brand configuration, placeholders & environment mapping
│   ├── data/                # Central data files: services.js, blogs.js, testimonials.js, faqs.js
│   ├── hooks/               # Media query & reduced-motion hooks
│   ├── layouts/             # MainLayout
│   ├── pages/               # Home, Services, ServiceCategory, ServiceDetails, About, Blog, BlogDetails, Contact, Enquiry, Policies, NotFound
│   ├── routes/AppRoutes.jsx # Code-split React Router configuration
│   └── utils/               # Validators & SEO JSON-LD builders
├── .env.example
├── vercel.json              # Vercel SPA fallback rewrite
└── vite.config.js
```

---

## Installation & Development

1. **Install dependencies:**
   ```bash
   npm install --legacy-peer-deps
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env` and populate confirmed business values:
   ```bash
   cp .env.example .env
   ```

   Variables:
   - `VITE_SITE_URL` – Public production URL (used for canonical URLs & JSON-LD)
   - `VITE_API_BASE_URL` – Express/Node.js backend base URL (`POST ${VITE_API_BASE_URL}/api/enquiries`)
   - `VITE_GOOGLE_MAPS_EMBED_URL` – Verified Google Maps embed iframe URL for `/contact-us`
   - `VITE_PHONE_NUMBER` – Verified contact phone number
   - `VITE_WHATSAPP_NUMBER` – Verified WhatsApp number with country code (e.g. `919876543210`)
   - `VITE_CONTACT_EMAIL` – Verified contact email
   - `VITE_BUSINESS_ADDRESS` – Confirmed office address
   - `VITE_SERVICE_LOCATION` – Confirmed service coverage city/region
   - `VITE_BUSINESS_HOURS` – Confirmed operating hours

3. **Run development server:**
   ```bash
   npm run dev
   ```

4. **Lint and production build:**
   ```bash
   npm run lint
   npm run build
   npm run preview
   ```

---

## Client Confirmation Checklist Before Go-Live

1. Add verified phone, WhatsApp, email, address, hours, and `VITE_GOOGLE_MAPS_EMBED_URL` in `.env` (or `src/config/business.js`).
2. Connect `VITE_API_BASE_URL` to your Node.js/Express backend (`POST /api/enquiries`) with rate limiting, CORS, and server-side validation.
3. Add approved customer reviews to `src/data/testimonials.js` (`APPROVED_REVIEWS`) and replace illustrative before/after previews with genuine project photographs.
4. Review and approve draft legal text in `src/pages/PrivacyPolicy.jsx` and `src/pages/Terms.jsx`.
5. Update `public/robots.txt` and `public/sitemap.xml` domain (`https://deepcleaningcare.example`) with your production domain.

---

## Deployment Notes (SPA Routing Fallback)

Because the app uses `BrowserRouter` for clean URLs (`/services/residential/1-bhk-apartment`, `/blog/...`), static hosting must rewrite unknown paths to `/index.html`:
- **Vercel:** Included via `vercel.json`
- **Netlify / Cloudflare Pages:** Included via `public/_redirects`
- **Nginx:** `try_files $uri $uri/ /index.html;`
