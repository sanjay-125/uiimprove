# UI Improvements Summary (`uiimprove` Branch)

This document summarizes all UI, layout, accessibility, and design-system refinements made on the `uiimprove` branch (branched from `master` at `d25f64a`).

---

## 1. Design System & `@ps/ui` Primitives

- **Semantic Surface & Glow Tokens** ([`packages/ui/src/tokens.css`](packages/ui/src/tokens.css))
  - Added `--surface-elevated`, `--border-strong`, and `--primary-glow` tokens for both dark mode (Graphite `#0B0C0E` + Cobalt `#4C7DFF`) and light mode (White `#FFFFFF` + Venom Red `#D7191F`), preserving all existing color tokens and Venom transition styling.
- **Atmospheric & Hairline Utilities** ([`apps/web/src/app/globals.css`](apps/web/src/app/globals.css))
  - Added `.bg-grid-architectural`, `.bg-hero-glow`, and `.surface-hairline` utilities for subtle depth without heavy WebGL overhead.
- **Shared Component Refinements**
  - [`packages/ui/src/Button.tsx`](packages/ui/src/Button.tsx): Added subtle inner top highlight and primary glow shadow to the `cosmic` CTA variant, plus refined hover borders on `secondary` and `outline`.
  - [`packages/ui/src/Card.tsx`](packages/ui/src/Card.tsx): Added `variant` support (`default`, `elevated`, `subtle`), rounded-2xl corners, and subtle top hairline highlights.
  - [`packages/ui/src/Container.tsx`](packages/ui/src/Container.tsx): Upgraded `SectionHeading` with pill-framed eyebrow badges and bold display headings.
  - [`packages/ui/src/FormField.tsx`](packages/ui/src/FormField.tsx): Standardized `Input`, `Textarea`, and `Select` to `h-10` / `text-sm` (`14px`) with clearer focus rings and hover borders.
  - [`packages/ui/src/CookieBanner.tsx`](packages/ui/src/CookieBanner.tsx): Refined surface elevation and backdrop blur.

---

## 2. Global Navigation, Footer & Error Views

- **Header** ([`apps/web/src/components/Header.tsx`](apps/web/src/components/Header.tsx))
  - Added scroll-aware elevation, active route pill/underline indicators, a hover-bridged `Services` dropdown with `Escape` and outside-click dismissal, consistent `lg:w-9 lg:h-9` icon action sizing, and a visible mobile `ThemeToggle` in the top bar alongside an improved mobile drawer.
- **Footer** ([`apps/web/src/components/Footer.tsx`](apps/web/src/components/Footer.tsx))
  - Improved desktop link readability (`text-[13px]`), column proportions, and `TransitionLink` integration.
- **404 & 500 Views** ([`apps/web/src/app/not-found.tsx`](apps/web/src/app/not-found.tsx), [`apps/web/src/app/error.tsx`](apps/web/src/app/error.tsx))
  - Framed inside elevated cards and replaced invalid nested `<Link><Button>` markup in `not-found.tsx` with `buttonVariants` directly on `<Link>`.

---

## 3. Home Page Redesign

- **Interactive Hero Blueprint** ([`apps/web/src/components/HeroArchitecturePanel.tsx`](apps/web/src/components/HeroArchitecturePanel.tsx), [`apps/web/src/app/(marketing)/page.tsx`](apps/web/src/app/(marketing)/page.tsx))
  - Balanced the hero with a 2-column layout featuring the new `HeroArchitecturePanel` on the right, allowing visitors to switch between **Full-Stack**, **RAG AI**, and **Cloud Infra** architectural blueprints with 3-layer pipelines, engineering guarantees, and direct service links.
  - Added a 3-column engineering trust strip (`100% Ownership`, `Strict Type-Safety`, `Zero Lock-In`) beneath the hero CTAs and subtle `.bg-grid-architectural` + `.bg-hero-glow` backdrop layers.
- **Section Fixes & Enhancements** ([`apps/web/src/app/(marketing)/page.tsx`](apps/web/src/app/(marketing)/page.tsx))
  - **Three Pillars**: Added numbered indices (`01`–`03`), icon badges, and clearer hover transitions.
  - **StrideFlow Preview**: Added a 4-layer Hybrid RAG stack card (`Vector Store`, `Retrieval`, `Verification`, `Deployment`).
  - **Featured Projects Grid Fix**: Fixed the filter/slice order so all **3 cards** fill the 3-column desktop grid evenly (previously filtered after slicing, leaving 2 cards), and replaced underscores globally (`replace(/_/g, ' ')`) so badges read `FULL STACK APP` instead of `FULL STACK_APP`.
  - **Technologies Grid**: Removed `max-w-[165px] truncate` clipping so full tool descriptions remain readable, paired with category icons and tool counts.
  - **5-Stage Methodology Strip**: Added a visual 5-stage pipeline preview (`Discovery` → `Planning` → `Development` → `Testing` → `Launch`) using `processStages` from `@ps/content`.
  - **Final CTA**: Framed in a subtly glowing grid-backed card with clear 2-business-day response expectations.

---

## 4. Marketing, Contact & Legal Pages

- **Services & Service Details** ([`apps/web/src/app/(marketing)/services/page.tsx`](apps/web/src/app/(marketing)/services/page.tsx), [`apps/web/src/app/(marketing)/services/[slug]/page.tsx`](apps/web/src/app/(marketing)/services/[slug]/page.tsx))
  - Added a quick-jump anchor pill bar at the top of `/services`, normalized desktop body copy from `12px` (`lg:text-xs`) to `14px` (`text-sm`), and aligned card surfaces.
- **Portfolio & Case Studies** ([`apps/web/src/app/(marketing)/projects/page.tsx`](apps/web/src/app/(marketing)/projects/page.tsx), [`apps/web/src/features/projects/ProjectFilterGrid.tsx`](apps/web/src/features/projects/ProjectFilterGrid.tsx), [`apps/web/src/app/(marketing)/projects/[slug]/page.tsx`](apps/web/src/app/(marketing)/projects/[slug]/page.tsx))
  - Added item counts to category filter tabs, prevented category pills from wrapping onto two lines, and normalized desktop card/body copy readability.
- **Products, About & How We Work** ([`apps/web/src/app/(marketing)/products/page.tsx`](apps/web/src/app/(marketing)/products/page.tsx), [`apps/web/src/app/(marketing)/about/page.tsx`](apps/web/src/app/(marketing)/about/page.tsx), [`apps/web/src/app/(marketing)/how-we-work/page.tsx`](apps/web/src/app/(marketing)/how-we-work/page.tsx))
  - Unified card surfaces, numbered value/FAQ cards (`Q01`–`Q05`), added numbered layers to the StrideFlow stack card, and added a bottom navigation CTA on `/about` while preserving all 31 `/how-we-work` DOM parity items.
- **Contact Page & Form** ([`apps/web/src/app/(marketing)/contact/page.tsx`](apps/web/src/app/(marketing)/contact/page.tsx), [`apps/web/src/features/contact/ContactForm.tsx`](apps/web/src/features/contact/ContactForm.tsx))
  - Added a connected vertical timeline spine to the 4-step "What Happens Next?" sidebar, added a "Project Brief" header to the form, aligned `Indicative Budget` and `Target Timeline` labels, shortened dropdown placeholder text to avoid wrapping, and standardized native `<select>` styling (`h-10 text-sm`).
- **Legal Pages** ([`privacy`](apps/web/src/app/(legal)/privacy/page.tsx), [`terms`](apps/web/src/app/(legal)/terms/page.tsx), [`cookies`](apps/web/src/app/(legal)/cookies/page.tsx))
  - Added cross-navigation pills between Privacy, Terms, and Cookies and improved section body typography.

---

## 5. Admin Operations Portal

- **Layout & Triage UI** ([`apps/web/src/app/admin/layout.tsx`](apps/web/src/app/admin/layout.tsx), [`apps/web/src/app/admin/page.tsx`](apps/web/src/app/admin/page.tsx))
  - Adjusted the admin header height to `h-14` with compact desktop `ThemeToggle` sizing.
  - Polished the sign-in screen with a `Lock` header emblem, password visibility toggle (`Eye` / `EyeOff`), `h-10 text-sm` inputs, and a back-to-site link.
  - Converted clickable queue `<div>` items into keyboard-accessible `<button type="button">` cards.

---

## 6. Verification & Git Branch

- **TypeScript (`tsc`)**: Passed with exit code `0` across `@ps/schemas`, `@ps/content`, `@ps/ui`, and `apps/web`.
- **Production Build (`next build`)**: Compiled cleanly and generated all 26 static/SSG routes.
- **Branch**: All changes are committed on local branch `uiimprove`.
