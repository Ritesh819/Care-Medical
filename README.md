# Care Medical Store — Pharmacy Website Demo

A clean, modern, frontend-only Next.js (App Router) demonstration website built for **Care Medical Store** in Sewarhi, Uttar Pradesh, India.

> **Note:** This is a frontend website demonstration designed for presentation and customer enquiry convenience (WhatsApp, telephone, and Google Maps directions). It does not include a backend, database, authentication, online ordering, or inventory management integration.

## Tech Stack

- **Framework:** Next.js (App Router, JavaScript ES6+ only — no TypeScript)
- **UI Library:** React
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Images:** `next/image` with local assets in `public/images/`

## Project Structure

```text
src/
  app/
    globals.css        # Tailwind CSS theme tokens and smooth scrolling
    layout.js          # Google Fonts (Inter & Plus Jakarta Sans) + SEO metadata
    page.js            # Single-page homepage composition
  components/
    Logo.jsx           # Custom geometric pharmacy icon & wordmark
    Navbar.jsx         # Sticky responsive navigation bar with mobile drawer
    Hero.jsx           # Hero banner with floating Google rating card
    TrustSection.jsx   # Verified Google rating, review count & location cards
    About.jsx          # Store introduction & verified address/closing time
    Categories.jsx     # Illustrative healthcare categories for enquiries
    WhyChooseUs.jsx    # Store contact & convenience highlights
    EnquirySection.jsx # Medicine availability enquiry (WhatsApp & Call)
    ContactSection.jsx # Store details, landmarks & Google Maps directions
    Footer.jsx         # Minimal footer with verified contact details
  data/
    storeData.js       # Centralized verified store information and links
public/
  images/              # Pharmacy photography assets
```

## Local Development

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Start the development server:**

   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build Check

```bash
npm run build
npm run start
```

## Deploying to Vercel

This project is ready for zero-configuration deployment on [Vercel](https://vercel.com/):

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in the Vercel dashboard (`Add New...` -> `Project`).
3. Leave the default Next.js build settings (`npm run build`) and click **Deploy**.
4. Alternatively, deploy directly from the terminal using the Vercel CLI:

   ```bash
   npx vercel
   ```
