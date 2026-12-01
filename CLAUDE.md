# CLAUDE.md

Personal portfolio for **Nour Al-Ein Raafat**, a full-stack web developer based in Cairo, Egypt.
This replaces the old site at https://nouralain.vercel.app (the old site is the content source).

## Tech stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- Framer Motion for animations
- `next-themes` for light/dark mode (default: follow system, toggle in navbar)
- `next/font` for fonts: **Geist Sans** (body/UI) + **Instrument Serif italic** (highlight words in headings)
- Deploy target: Vercel

## Design references

- Overall look, feel and animations: https://abdallaahmed.icu/en
- Projects section: https://www.tajmirul.site/#selected-projects (copy its layout and hover behavior)
- Do not copy either site's text, branding or images, only the layout ideas.

## Color palette (B: burgundy + cream + charcoal)

Define these as CSS variables in `globals.css` and map them in the Tailwind config. Never hardcode hex values in components.

| Token        | Light     | Dark      | Use                          |
| ------------ | --------- | --------- | ---------------------------- |
| `background` | `#F7F3EC` | `#111012` | page background              |
| `surface`    | `#FFFDF9` | `#1B1A1D` | cards, navbar, chips         |
| `foreground` | `#1C1A17` | `#F2EEE8` | main text                    |
| `muted`      | `#6B6358` | `#A39C92` | secondary text               |
| `accent`     | `#7B1E32` | `#B32A47` | burgundy: buttons, links, numbers, active states |
| `accent-soft`| `#7B1E32` | `#D96A82` | accent text on dark backgrounds (highlights) |
| `secondary`  | `#6B5E4A` | `#D8CBB5` | tags / chips text            |
| `border`     | `#E6DED1` | `#2A282C` | lines and borders            |

Text on `accent` buttons is white. Burgundy is the only strong color; keep everything else neutral.

## Page structure (single page, in this order)

1. **Intro loader**: the name "NOUR AL-EIN" animates in letter by letter, then the loader slides away to reveal the page. Show once per session (sessionStorage) and keep it short (~1.3s). It is CSS only, so it never waits for JavaScript.
2. **Navbar**: "NA." logo, links in page order (About, Work, Experience, Skills, Contact), theme toggle. On small screens it collapses into a toggle (hamburger) menu.
3. **Hero**
   - Left: an "Available for freelance" status badge, a big headline with one serif-italic burgundy word, a short intro line, and buttons: **Book a call** (mailto), **View projects** (scrolls to #work), **Download CV** (`/Nour_ElAin_Resume.pdf`). A row of core tech icons below.
   - Right: an **animated code editor window** (`nour.ts`) that types out a TypeScript object about Nour (role, location, stack, builds, available: true) with a blinking burgundy cursor. No photo.
4. **About**: medium length, no animated counters (see content below).
5. **Selected work** (`#work`): same design as tajmirul.site. A full-width list of big bold project titles numbered `01.`, `02.`… with tech tags under each, and lines between rows. Hovering a row shows a floating screenshot preview that follows the mouse. Clicking opens the **live demo in a new tab** (`target="_blank" rel="noopener noreferrer"`). On touch devices there's no hover preview, so show a small thumbnail instead.
6. **What I do**: 4 numbered items (see content below).
7. **Experience timeline**: a vertical line with a burgundy dot per role and a line that fills as you scroll. Each role shows title, company, dates, 2–3 bullets and tech chips. The user may remove this section later, so keep it a self-contained component.
8. **Skills folders**: 3 folders (Frontend, Backend and database, Tools and DevOps), each with a raised tab, a short description and an Open/Close pill (inspired by abdallaahmed.icu). A closed folder shows its first icons peeking out from inside it. Opening one turns it burgundy and its skill pills pop up above it. Only one is open at a time; the first starts open.
9. **GitHub activity**: contribution graph for `nouralain` (e.g. `react-github-calendar`), colored with the burgundy scale.
10. **Contact + footer**: a "Have a project in mind?" heading, a big email link, social icons, and copyright.
11. **Floating WhatsApp button**: bottom-right, links to `https://wa.me/201041124587` in a new tab. It's a free link, no Twilio or API.

Animations: sections fade and slide up on scroll, once (the `Reveal` component). Respect `prefers-reduced-motion`. Smooth theme switch.

Content must be visible without JavaScript: never server-render text at `opacity: 0`. Use CSS for on-load animations (the hero `h1` moves but doesn't fade).

## Content

**Name:** Nour Al-Ein Raafat · **Role:** Full-Stack Developer · **Location:** Cairo, Egypt
**Email:** nourealainahmed1@gmail.com
**GitHub:** https://github.com/nouralain
**LinkedIn:** https://www.linkedin.com/in/nour-el-ain-ayoub-22b545378 (this is the correct one)
**Phone:** not shown on the site (only in the CV and the WhatsApp link)
**CV:** download from https://nouralain.vercel.app/static/media/Nour_ElAin_Resume_.f47d44d1215575765de6.pdf and save it as `public/Nour_ElAin_Resume.pdf`

### About (approved text)

I'm Nour Al-Ein, a full-stack developer from Cairo who turns ideas into complete, production-ready web products, from the database to the last hover state.

I work across the whole stack, mostly with Next.js and TypeScript on the front end, and Node.js with SQL databases like PostgreSQL (through Prisma) on the back end. I enjoy the parts many developers skip: clean data flow, solid authentication, and interfaces that feel fast. Whether it's a SaaS platform, a business website, an online store or a custom API, I take it from first idea to launch and build it to be easy to grow and maintain.

(Keep the About text general: don't mention specific projects, so new clients see a broad skill set.)

Outside of code, you'll find me gaming, making graphic designs, or exploring new places.

### What I do (approved)

1. **SaaS platforms**: role-based portals, authentication, dashboards, real-time data.
2. **Business websites**: fast and SEO-friendly, with a CMS your client can edit and working contact forms.
3. **E-commerce**: product catalogs, cart, wishlist, checkout.
4. **APIs and backends**: REST and GraphQL APIs, databases, Docker and CI/CD.

### Projects (in this order)

Screenshots: take fresh screenshots of each live demo (desktop, 16:10) and save them as `public/projects/<slug>.webp`.

| # | Title | Slug | Description | Tags | Demo | GitHub |
|---|-------|------|-------------|------|------|--------|
| 01 | Afaq Group | afaq | Website for an exhibition and event management company with Sanity CMS, deep-linked service tabs, and a secure contact system (Server Actions, Zod, Resend). | Next.js, TypeScript, Sanity, Tailwind CSS, Shadcn | https://www.afaqegypt.com/ | — |
| 02 | In Light | inlight | Market research platform powering MENA's first proprietary online consumer panel, with six role-based portals (Admin, Client, Accountant, Respondent, Medical Respondent, Moderator). | Next.js, TypeScript, Convex, Clerk, Tailwind CSS, Shadcn, Zod | https://www.in-light.tech/ | — |
| 03 | Egypt LogiTech Expo | logitech | Website for Egypt's international warehousing, cold chain and logistics exhibition, with stand booking, visitor registration, and buyers' program applications stored in PostgreSQL. | Next.js, TypeScript, Prisma, PostgreSQL, Tailwind CSS, Shadcn | https://logitech-eta.vercel.app/ | — (private repo) |
| 04 | Cartify | cartify | Full-stack e-commerce platform with product browsing, filtering, cart, wishlist, and checkout. | Next.js, TypeScript, Tailwind CSS, Shadcn, Zod, Auth.js, Redux Toolkit | https://cartify-v2.vercel.app/ | — |
| 05 | Flux Circle | flux-circle | Social platform with posts, likes, comments and replies, and real-time notifications. | React.js, JavaScript, Tailwind CSS, TanStack Query, Zod, HeroUI, Axios | https://flux-circle-social-app-agw5.vercel.app/ | https://github.com/nouralain/FluxCircle-social-app |
| 06 | Nutriplan | nutriplan | Vanilla JS app for logging meals, tracking daily calories, and visualizing weekly nutrition, built with OOP. | JavaScript, Bootstrap, OOP | https://nutri-plan-rust.vercel.app/ | https://github.com/nouralain/NutriPlan |
| 07 | ContactHub | contacthub | CRUD contact manager with Favorites and Emergency categories, supporting 1,000+ contacts. | JavaScript, Bootstrap | https://contact-hub-mu.vercel.app/ | https://github.com/nouralain/ContactHub |
| 08 | UX Blog | ux-blog | Blog website about tech, design, and culture. | HTML, CSS | https://nouralain.github.io/The-UX-review-Blog-/ | https://github.com/nouralain/The-UX-review-Blog- |

### Experience

1. **Freelance Full-Stack Developer, In Light Consumer Insights** (May 2026 – Present)
   - Built and shipped the company's marketing website with Next.js, Shadcn UI and Server Actions, plus a contact pipeline using Resend, React Hook Form and Zod.
   - Designed and built a full-stack survey and rewards platform with six role-based portals (Admin, Client, Accountant, Respondent, Medical Respondent, Moderator) using Next.js, TypeScript and Convex.
   - Implemented Clerk authentication and a typed status-return pattern for business logic across Convex queries and mutations.
   - Tags: Next.js, TypeScript, Convex, Clerk, Shadcn, Zod
2. **Freelance Full-Stack Developer, Afaq (Exhibitions and Events)** (June 2026 – July 2026)
   - Built a high-performance website for an event and exhibition agency with Next.js, TypeScript and Tailwind CSS.
   - Integrated Sanity CMS so non-technical team members can manage page content.
   - Set up a secure contact form (Server Actions, Zod, Resend), custom domain DNS, Vercel deployment and Google Analytics.
   - Tags: Next.js, TypeScript, Sanity, Tailwind CSS, Resend
3. **Frontend Developer Intern, Route Academy** (June 2025 – Feb 2026), Dokki, Egypt
   - Built and deployed 2+ full-stack web apps from scratch with React.js, TypeScript, Next.js and REST APIs.
   - Used production patterns: custom hooks, protected routes, SSR with the App Router, React Hook Form + Zod.
   - Managed global state with Redux Toolkit and server state with TanStack Query.
   - Tags: React.js, Next.js, TypeScript, Redux Toolkit, TanStack Query

### Skills (for the folders)

- **Frontend:** JavaScript, TypeScript, React.js, Next.js, Redux, TanStack Query, Tailwind CSS, Bootstrap, Material UI, Shadcn, Zod
- **Backend and database:** Node.js, Express.js, MongoDB, PostgreSQL, SQL, Prisma, Convex, GraphQL, Redis, Auth.js, Clerk, OAuth2, Sanity
- **Tools and DevOps:** Git, Docker, CI/CD, Vitest, Postman, Sentry, VS Code, Cursor

Hero core-stack icons: Next.js, TypeScript, React, Node.js, PostgreSQL, Prisma, MongoDB, Tailwind CSS.

Whenever Node.js is mentioned as the backend, also mention PostgreSQL / Prisma / SQL (Nour works with SQL databases, not only Node).

## Conventions

- Keep content in typed data files under `src/data/` (`projects.ts`, `experience.ts`, `skills.ts`, `site.ts`) so it can be edited without touching components.
- One component per section in `src/components/sections/`; shared UI pieces in `src/components/ui/`.
- Use `next/image` for all images.
- Responsive and mobile-first. Test at 375px, 768px and 1280px, with no horizontal scroll.
- Accessibility: semantic headings, alt text, visible focus states, `aria-label` on icon-only buttons, good contrast in both themes.
- Metadata: title "Nour Al-Ein | Full-Stack Developer", description, Open Graph image, favicon.
- Run `npm run lint` and `npm run build` before calling any task done.

## Git workflow

- Never commit directly to `main`.
- One branch per section or task, named after it (`hero-edits`, `projects-section`, `seo-metadata`). Each edit is its own focused commit on that branch.
- Only when the user wants to compare two different looks, create a short-lived side branch for the alternative (`hero-alt-glow`), and delete it once one is picked.
- Do not merge into `main` until the user explicitly says the section is done. Then merge, switch the working copy to `main`, push, and offer to delete merged branches.

## Suggesting skills

The user is still learning when a skill is useful. Whenever you notice a multi-step procedure the user is likely to repeat (for example: creating a design variant on a branch, screenshotting and comparing versions, deploying, adding a new project to the portfolio), say so right away in your reply, e.g. "This could be a skill:", explaining in one or two lines what the skill would do and why it would help. Offer to create it, but don't create it without approval.
