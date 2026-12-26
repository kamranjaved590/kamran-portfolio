# Kamran Javed — Frontend Developer Portfolio

Bold cinematic dark portfolio for **Kamran Javed**, a Software Engineer and
Frontend Developer from Lahore, Pakistan, specializing in React.js and Next.js.
Near-black design with glowing green (primary) and red (secondary) accents,
a floating glass pill navbar, huge futuristic display typography, a rotating
role line, tilted photo card, manifesto block, services, skills chips,
project case studies, scroll reveals and a subtle desktop-only cursor ring.
Dark-only by design; respects `prefers-reduced-motion`.

## Tech Stack

- **Next.js** (App Router) + **TypeScript**
- **Tailwind CSS v4** with a custom cinematic dark design system (Space Grotesk display + Geist body)
- **shadcn/ui-style** components (`components/ui`)
- **Lucide** icons, **Framer Motion** subtle animations
- **React Hook Form** + **Zod** contact-form validation
- Vercel deployment ready

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts: `npm run build`, `npm start`, `npm run lint`.

## Project Structure

```
app/                  Routes: home, /projects/[slug] case studies, 404, sitemap, robots
components/           Glass pill navbar, big footer CTA, sections, contact form,
                      project cards, rotating role line, custom cursor ring
components/ui/        shadcn/ui-style Button and Badge
lib/data.ts           ALL editable content: profile, skills, projects, links
lib/utils.ts          cn() class helper
public/               Static files (add photo + CV here)
```

## Editing Content — TODO Placeholders

Everything editable lives in **`lib/data.ts`**. Already in place: profile photo
(`public/profile.jpg`), CV (`public/Kamran-Javed-CV.pdf`), public email, logo
(`public/logo.png`), and real GitHub repository links for all four projects
(SmartHRX, Al-Madina Protein Farm, Restaurant POS frontend demo, and Travel
Wanderly landing page). Al-Madina Protein Farm also links to its live site.

Still needed from Kamran:

1. **Live links** — SmartHRX, Restaurant POS and Travel Wanderly have no live
   deployment yet; set `liveUrl` in `lib/data.ts` when they are deployed.
2. **Project screenshots** — replace the CSS mockup placeholders in
   `components/project-visual.tsx` with real screenshots.
3. **Contact form email service** — connect Resend/Formspree in
   `components/contact-form.tsx` (`onSubmit`). Until then the form validates input
   and honestly tells visitors the message was not sent.
4. **Site URL** — update `site.url` in `lib/data.ts` after deployment (SEO/sitemap).

## Deployment (Vercel)

Push this project to GitHub, import it in [Vercel](https://vercel.com/new),
and deploy with the default Next.js settings. No environment variables are required.
