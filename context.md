# Project Context & Architecture

## Project Overview
- **Name:** Shivansh Raj Portfolio (`shivansh-portfolio`)
- **Subject:** Shivansh Raj — Software Engineer, AI Developer, and Full-Stack builder at Delhi Technological University (DTU, B.Tech AE 2024–2028).
- **Architecture:** Next.js 14 App Router single-page portfolio. Undergoing a multi-chunk redesign towards a minimal, dark gold-and-black aesthetic with a fixed left column and scrolling right column.
- **Current State:** Functional, builds cleanly (`next build` succeeds with 0 errors/warnings). Branch: `redesign-editorial` (branched from `redesign-gold-minimal`).
- **Redesign Direction:** "Quiet editorial, black and gold" — Instrument Serif display face, gold used sparingly, fewer boxes, no terminal theme.
- **Superseded notes:** `Loader.tsx` deleted in R1; `docs/` folder no longer exists; `public/resume.pdf` exists; display font is Instrument Serif (Syne removed). Old chunk logs stay as history.

## Tech Stack
- **Framework:** Next.js `14.2.35` (App Router)
- **UI & Runtime:** React `^18`, React DOM `^18`, Node `v24.11.1` (no node version pinned in package.json)
- **Package Manager:** `npm` (via `package-lock.json`)
- **3D & Graphics:** 
  - Uninstalled in Chunk 7: `three`, `@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`, `@types/three` (all 3D WebGL runtime code removed)
- **Animation & Scrolling:**
  - `motion`: `^14.14.0` (via `motion/react`)
  - `gsap`: `^3.12.5`
  - `@gsap/react`: `^2.1.1`
  - `lenis`: `^1.1.14`
- **State Management:** `zustand`: `^4.5.4`
- **Styling:**
  - `tailwindcss`: `^3.4.1`
  - `postcss`: `^8`
  - `clsx`: `^2.1.1`
- **Typography:**
  - Active: Google Fonts via `next/font/google`: `Syne` (display variable), `Inter` (body), `JetBrains_Mono` (mono variable `--font-mono`)
  - Local font files in `app/fonts/`: deleted (Geist fonts removed)
- **Tooling & Linting:** TypeScript `^5`, ESLint `^8`, `eslint-config-next` `14.2.35`, Prettier `^3.3.3`

## Folder Structure
```
Project_Shivansh/
├── app/
│   ├── favicon.ico
│   ├── fonts.ts
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── providers/
│   │   ├── MainShell.tsx
│   │   ├── SmoothScrollProvider.tsx
│   │   └── TabTitleController.tsx
│   ├── scenes/
│   │   ├── ContactScene.tsx
│   │   ├── JourneyScene.tsx
│   │   ├── ProjectDetailOverlay.tsx
│   │   └── SkillsScene.tsx
│   ├── sections/
│   │   └── ProjectsList.tsx
│   └── ui/
│       ├── Cursor.tsx
│       ├── CursorSpotlight.tsx
│       ├── DebugHUD.tsx
│       ├── Loader.tsx
│       └── Nav.tsx
├── content/
│   ├── contact.ts
│   ├── identity.ts
│   ├── journey.ts (active - educationHistory exported)
│   ├── projects.ts
│   └── skills.ts
├── docs/
├── lib/
│   ├── motion/
│   │   ├── index.ts
│   │   └── tokens.ts
│   ├── constants.ts
│   ├── scrollStore.ts
│   ├── sound.ts
│   └── soundStore.ts
├── public/
│   ├── images/
│   │   └── shivansh.jpg (181 KB real JPEG)
│   ├── videos/ (4 MP4 files: aria_vid.mp4, ind_sig.mp4, obsidian_vid.mp4, shivantra_vid.mp4, 2.96 MB)
│   └── resume.pdf (126 KB)
├── .env.local
├── .eslintrc.json
├── .gitignore
├── .prettierignore
├── .prettierrc
├── .vercelignore
├── active-theory-example.mp4 (15.4 MB - root dev asset)
├── content-brief.md
├── indiasignal_image.png (604 KB - root dev asset)
├── obsidian_image.png (336 KB - root dev asset)
├── next.config.mjs
├── package.json
├── package-lock.json
├── postcss.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```

## Design Tokens

### Color Palette
- **Primary Brand Amber / Gold:** `#F5B800`
  - Defined in `globals.css`: `--color-accent-gold: #F5B800;`
  - Defined in `tailwind.config.ts`: `accent.gold: 'var(--color-accent-gold)'`
  - Consistently used across scene cards, loader accents, nav highlights, and interactive borders.
- **Secondary Accent (Dim Gold):** `#A67C00`
  - Defined in `globals.css`: `--color-accent-gold-dim: #A67C00;`
  - Defined in `tailwind.config.ts`: `accent['gold-dim']: 'var(--color-accent-gold-dim)'`
  - Used in gradients, second light channels, and secondary interactive states where dual accents were formerly used.
- **Surface & Backgrounds:**
  - Base pitch black: `#000000` (`--color-bg-base: 0 0 0`)
  - Deep dark surfaces: `#08090d` (`--color-bg-surface: 8 9 13`), `#0e1018` (`--color-bg-surface-elevated: 14 16 24`)
  - Card surfaces: `rgba(255, 255, 255, 0.02)` (`--color-surface-card` / `surface.card`)
  - Card hover surfaces: `rgba(255, 255, 255, 0.04)` (`--color-surface-card-hover` / `surface['card-hover']`)
  - Backdrop blur eliminated from all scene cards and active lists; retained strictly on modal overlay (`ProjectDetailOverlay.tsx`) and mobile dock (`Nav.tsx`). `.glass-panel` removed.
- **Borders & Glows:**
  - Subtle: `rgba(255, 255, 255, 0.06)` (`--color-border-subtle`)
  - Glow: `rgba(245, 184, 0, 0.3)` (`--color-border-glow`)
  - Accent glow: `rgba(245, 184, 0, 0.15)` (`--color-accent-glow`)
  - Utilities: `.glow-gold` (`box-shadow: 0 0 35px -5px rgba(245, 184, 0, 0.3)`), `.glow-gold-dim` (`box-shadow: 0 0 35px -5px rgba(166, 124, 0, 0.3)`)
  - Amber border accents: `#F5B800/30`, `#F5B800/40`, `#F5B800/60`
- **Selection:** `rgba(245, 184, 0, 0.25)`
- **Text:**
  - Primary: `#f8fafc` (`--color-text-primary`)
  - Secondary: `#94a3b8` (`--color-text-secondary`)
  - Muted: `#475569` (`--color-text-muted`)
- **Cyan & Violet Status:** Fully eliminated from active UI, layout, store, and Tailwind configuration. Three orphan unmounted components (`HeroShaderBackground.tsx`, `Journey3DObjects.tsx`, `Skills3DConstellation.tsx`) intentionally retain legacy values until deletion in Chunk 7.

### Typography Tokens
- Display font: `Syne` (variable font, `--font-display`)
- Body font: `Inter` (variable font, `--font-body`)
- Code / Mono: `JetBrains Mono` via `next/font/google` (`--font-mono`, `fontFamily.mono`)
- *Note: Geist fonts deleted from `app/fonts/`.*
- Fluid Clamp Scales (`globals.css`):
  - `display-xxl`: `clamp(2.75rem, 7.5vw, 7.5rem)`
  - `display-xl`: `clamp(2.2rem, 5.5vw, 5.5rem)`
  - `display-lg`: `clamp(1.75rem, 3.2vw, 3.25rem)`
  - `heading-md`: `clamp(1.3rem, 2vw, 2.2rem)`
  - `watermark`: `clamp(4.5rem, 12vw, 14rem)`
  - `body-lg`: `clamp(1.05rem, 0.9vw, 1.3rem)`
  - `body-md`: `clamp(0.95rem, 0.5vw, 1.05rem)`
  - `body-sm`: `clamp(0.8rem, 0.3vw, 0.9rem)`
  - `caption`: `clamp(0.68rem, 0.25vw, 0.75rem)`

### Motion Tokens (`lib/motion/tokens.ts`)
- **Easings:**
  - `cinematic`: GSAP `'power4.inOut'` / CSS `cubic-bezier(0.76, 0, 0.24, 1)`
  - `snap`: GSAP `'expo.out'` / CSS `cubic-bezier(0.16, 1, 0.3, 1)`
  - `enter`: GSAP `'power2.out'` / CSS `cubic-bezier(0.33, 1, 0.68, 1)`
  - `exit`: GSAP `'power2.in'` / CSS `cubic-bezier(0.32, 0, 0.67, 0)`
  - `spring`: GSAP `'back.out(1.4)'` / CSS `cubic-bezier(0.34, 1.56, 0.64, 1)`
- **Durations:**
  - `fast`: `0.15s` (`150ms`), `base`: `0.4s` (`400ms`), `slow`: `0.8s` (`800ms`), `cinematic`: `1.4s` (`1400ms`), `epic`: `2.4s` (`2400ms`)

## Tentative Redesign Roadmap
1. **Chunk 1 (Done):** Safety branch, remove scroll-scrubbed frame background, delete 300 JPG frames, decouple preloader and store, establish solid black base `#000000`, register `--color-accent-gold: #F5B800`.
2. **Chunk 2 (Done):** Palette swap to gold and black — defined gold (`#F5B800`) and dim gold (`#A67C00`), removed cyan and violet tokens, updated selection, cursor, HUD, CameraRig lighting, and contact button.
3. **Chunk 3 (Done):** Gold cursor spotlight (desktop-only interactive glow at `z-[1]`, 600px radial gradient, lerp 0.12, rAF with idle cutoff, zero mousemove React re-renders) + orange gradient clearance (`#E65100`, `#FFB300`).
4. **Chunk 4 (Done):** Two-column shell — fixed left column (hero/identity/nav) + scrolling right column (normal document flow: About, HTML ProjectsList, Skills, Contact). Unmounted WebGL Scene, unmounted HeroScene and ProjectsScene, decoupled Loader to fixed 800ms sequence, updated SECTION_IDS to 4 canonical sections, replaced ScrollTriggers with IntersectionObserver.
5. **Chunk 5 (Done):** About section with personal photo (`public/images/shivansh.jpg`) + consolidated education content into `content/journey.ts`.
6. **Chunk 6 (Done):** Polish: photo hygiene (real JPEG 1000x1000, 181 KB), card surfaces (`surface.card` & `surface['card-hover']`), removed backdrop-blur from all active scene cards, JetBrains Mono font integration, projects list hover dimming (lg+), CursorSpotlight constants extracted.
6b. **Chunk 6b (Done):** Layout fixes: Name container query clamp `clamp(2rem, 10.5cqw, 4.5rem)` in left column; Skills section re-layout (stacked header, wrapping filter pills, full-width compact stats row, responsive category grid with unbreakable tags/pills, quote card relocated below grid).
7. **Chunk 7 (Done):** Cleanup: deleted 9 WebGL canvas files, deleted `components/canvas/`, deleted `HeroScene.tsx` & `ProjectsScene.tsx`, deleted `app/style-guide/`, deleted `docs/transitions.md`. Uninstalled `three`, `@react-three/*`, and `@types/three`. Cleaned `scrollStore.ts` and `constants.ts`.
8. **Chunk 8 (Done):** Mobile polish (photo frame offset, email clamp & break, loader mobile sizing), gated DebugHUD (`NODE_ENV`), loader session storage & reduced-motion skip, metadataBase & dynamic opengraph-image, single-column skills grid refinement, accessibility skip link & single h1 & semantic footer, Lighthouse audit (Perf 85, A11y 96, Best Practices 100, SEO 100), updated README.
9. **Chunk 9 (Done):** Project Preview video per project in detail modal, real GitHub links on modal and project cards, clean removal of legacy media grid & placeholders, hidden inactive live demo buttons.
9c. **Chunk 9c (Done):** Fix preview video error state in dev mode (React 18 Strict Mode cleanup collision). Verified in both `next dev` and `next start`.

## Redesign R1-R6
Direction: quiet editorial, black and gold. Gold is an accent only (one word in the name, active nav, thin rules, hover states, the primary button). Instrument Serif for the name, headings and project titles; Inter for body; mono only for years and tags, never under 12px. Fewer boxes: whitespace and thin rules separate sections, cards are for projects only. No terminal or system theme, no fake status text. Copy must be specific and true; never invent metrics, testimonials or links. Projects are the centrepiece with preview media. Skills are grouped plain text with no self-rated levels.

Roadmap:
- R1 foundations: DONE (48b4535). Tokens, Instrument Serif, loader removed.
- R1b verification, audits, doc reconcile, housekeeping: DONE (2c4eb28, e86975b).
- R2 identity: left column, nav, positioning line, availability line. Copy comes from the owner. DONE (140fe04).
- R3 projects as the centrepiece: preview media in cards (still frame from `#t=0.1`, video plays on hover), plain-text role/hook/technologies, GitHub/Live link row, and heading typography pass. DONE (f31b729).
- R4 About and education: remove the stats bar and the "What I Do" grid; short real bio plus education list; photo treatment. DONE (a45e931). Note: the roadmap originally also listed "the count-ups" here, but the count-ups belong to **R5** — `CountUp` lives in `components/scenes/SkillsScene.tsx` (imported at line 8, used at lines 177 and 185), not in the About section, so nothing about them was touched in R4.
- R5 skills and contact: skills as grouped plain text with no levels; contact email-first, form optional; remove the Transmission/terminal theme; footer. **Also: remove the count-ups (`CountUp` in `SkillsScene.tsx`) — moved here from R4 because `CountUp` lives in SkillsScene.** DONE (059658b). Also deleted the now-unused `components/ui/SpotlightCard.tsx` and `components/ui/CountUp.tsx` (zero importers).
- R6a visual cleanup and the project modal: DONE (`39198d4`, `d02a489`, `72ba67a`, `3e01ad7`). Removed the fixed blueprint dot-grid overlay in `app/layout.tsx` and deleted `.bg-technical-grid` from `globals.css` (it had zero other users); removed the broken `lg` sibling hover-dimming from `ProjectsList.tsx` (added in chunk 6, never worked — see the defect below, resolved here by deleting the feature rather than fighting the inline `opacity`); simplified the mobile dock in `Nav.tsx` (removed the active-pill chip; the radar dots and dock glow shadows were already gone since R2 `140fe04`), keeping the blur backdrop, the four items, the active-section behaviour and focus rings, with gold only for the active item and labels ≥ 12px; removed the custom cursor (`components/ui/Cursor.tsx` deleted and unmounted from `app/layout.tsx`, so the `cursor: none` is gone and the native cursor shows again — `getComputedStyle(document.body).cursor` is `auto`, links/buttons/cards are `pointer`); restyled the project modal (`ProjectDetailOverlay.tsx`) as a case study. GSAP was kept exactly as-is in R6a (it is dropped in R6b). **Revert the cursor removal:** `git checkout 72ba67a^ -- components/ui/Cursor.tsx` then re-add its `import Cursor from '@/components/ui/Cursor'` and the `<Cursor />` mount in `app/layout.tsx`.
- R6b (drop GSAP, Lenis own rAF, modal motion, video pause control): DONE (`7b9f56a`, `a41e252`, `71166b3`, `2a1e841`). `SmoothScrollProvider.tsx` now drives Lenis from its own `requestAnimationFrame` loop (no `gsap.ticker`, no `lagSmoothing`, no ScrollTrigger); the modal enter/exit uses `motion` (`motion/react`) via `AnimatePresence` + `onExitComplete`; a "Pause preview"/"Play preview" text button was added below the modal video; `gsap` and `@gsap/react` were uninstalled, `lib/motion/index.ts` was deleted and `lib/motion/tokens.ts` trimmed to `easingCSS`, `motionEase`, `durationMS` (kept — `tailwind.config.ts` imports it). First Load JS for `/` 199 → 155 kB. Full log below.
- R6c polish and ship: DONE (`b7c87e5`, `c3b8b6c`, `6a310f0`, `47a0974`, `137a274`). Contrast pass (0 failing pairs before and after; latent `text-neutral-500` → `text-neutral-400`); Lighthouse mobile Performance 85 → **89** (both runs), Accessibility 96 → **100**, Best Practices **96** and SEO **100** (Best Practices drops on localhost only because the analytics script 404s — see checklist); Vercel Analytics via `@vercel/analytics` (`@vercel/analytics/next`, mounted once at the end of `<body>`); `app/opengraph-image.tsx` restyled (1200×630, black, off-white "Shivansh" / gold "Raj" / muted role line; valid PNG confirmed); the three root dev assets `git rm --cached` + added to `.gitignore` (left on disk; still in history so the GitHub size does not shrink); README synced; a full-page `prefers-reduced-motion` pass and a modal re-check for all 4 projects. **Not merged** — the pre-deploy checklist (owner actions) sits at the end of the R6c log below.
- R6 known defect — RESOLVED in R6a: the `lg` sibling hover-dimming in the projects list did not apply (motion's `whileInView` leaves an inline `opacity: 1` that beats `lg:group-hover/projects:opacity-60`). Pre-existing since chunk 10, confirmed broken at HEAD `8dbe6c9`; R3 preserved the markup unchanged. R6a removed the feature (deleted the `lg:group/projects` wrapper and the `lg:group-hover/projects:opacity-60` / `lg:hover:!opacity-100` classes) rather than fight the inline style.

Open decisions: tracked dev files in the repo (active-theory-example.mp4, indiasignal_image.png, obsidian_image.png, content-brief.md); the console easter egg in ContactScene.

## Development & Testing Rules
- Verify video and animation changes in `next dev` as well as `next start` (Strict Mode behaves differently: simulated unmount -> remount runs effect cleanups in dev).
- Always ensure headless CDP browser tests verify both production and dev server environments when touching media or animation lifecycles.

## Old journey.ts (replaced)
```ts
export interface Milestone {
  year: string
  title: string
  description: string
}

export const milestones: Milestone[] = [
  {
    year: '2024',
    title: 'Started Engineering at DTU',
    description:
      'Joined Delhi Technological University in Mechanical Engineering (Automobile). This marked the beginning of my engineering journey and sparked my interest in software development beyond the classroom.',
  },
  {
    year: '2024',
    title: 'Entered the World of Programming',
    description:
      'Started learning programming from scratch, exploring web development, Python, Java, and problem-solving while discovering my passion for software engineering.',
  },
  {
    year: '2025',
    title: 'Built My First AI Applications',
    description:
      'Developed AI-powered assistants focused on intelligent conversations, automation, and productivity. This helped me understand how AI can solve practical problems.',
  },
  {
    year: '2025',
    title: 'Started Building Real Products',
    description:
      'Shifted from learning concepts to creating complete software projects including AI assistants, automation tools, and full-stack applications with real-world use cases.',
  },
  {
    year: '2026',
    title: 'Expanding Into Full-Stack & AI Engineering',
    description:
      'Focused on developing scalable applications, improving software engineering skills, strengthening DSA, and building products that combine artificial intelligence with modern web technologies.',
  },
  {
    year: 'Future',
    title: 'The Vision',
    description:
      'Build innovative AI products that impact millions of users while growing into a software engineer capable of creating world-class digital experiences.',
  },
]
```

## Removed copy (R4 archive)
Copy removed from the About section in R4 (`components/scenes/JourneyScene.tsx`). Every string below was hard-coded in that component — none of it lived in a content data file, so nothing was removed from `content/`. Archived verbatim; the JSX entity forms `&amp;` and `&mdash;` render as `&` and `—`.

### Stats bar (the 4-item card) — removed
1. Delhi Technological University (DTU) — College
2. B.Tech AE — Mechanical Engineering (Automotive)
3. Problem Solver — By Mindset
4. Builder — By Passion

### "What I Do" grid (the 6 cards) — removed
1. Build Intelligent Solutions — I build web and mobile applications that are fast, scalable, and solve real-world problems.
2. Turn Ideas Into Impact — I ideate, design, and ship products that create value and make a difference.
3. AI-Powered Experiences — I integrate AI to create smart, conversational, and automation-driven applications.
4. Automate & Optimize — I love automation — building tools and workflows that save time and boost productivity.
5. Full-Stack Development — I enjoy building end-to-end products — from clean UIs to robust backends and databases.
6. Continuous Learner — I'm always exploring new technologies and leveling up every single day.

### Also removed in R4 (decoration, not copy)
- The "ABOUT" pill badge with its pulsing gold dot, and the "DOWNLOAD RESUME" pill (the left column keeps the resume link).
- The photo HUD tags "SYS // 01" and "DTU · AE", the offset gold frame, and every `SpotlightCard` wrapper in this section.

## Removed copy (R5 archive)
Copy and UI labels removed from `components/scenes/SkillsScene.tsx` and `components/scenes/ContactScene.tsx` in R5. All of it was hard-coded in those two components — none of it lived in a content data file. Archived verbatim (JSX entities render as their literal characters: `&amp;` → `&`, `&mdash;` → `—`, `&ndash;` → `–`).

### Skills — heading badge — removed
- `SKILLS & COMPETENCIES` (the pill badge above the h2; the h2 itself keeps its words).

### Skills — "Skills Overview" card — removed
- Heading: `Skills Overview`
- Stat labels and values: `Categories`, `Technologies`, `Advanced`, `In Problem Solving & Building Solutions` (the counters themselves were `6` and `22+`).

### Skills — quote card — removed
- `I focus on learning deeply, building consistently, and solving real-world problems with clean and efficient code.`
- `— Shivansh Raj`

### Contact — header badge and status — removed
- `Contact` (the pill badge above the h2; the h2 itself keeps its words).
- `[ SYSTEM : TERMINAL_READY ]` (the terminal toggle button label).
- `CONNECT & NETWORK` (the label above the social links).

### Contact — terminal drawer — removed in full
- `bash — 80x24`
- `● CONNECTED`
- `shivansh@dtu:~$ shivansh --status`
- `● SYSTEM STATUS: ONLINE & OPERATIONAL`
- `Identity: Shivansh Raj — Software Engineer & AI Developer`
- `Institution: Delhi Technological University (DTU, 2024–2028)`
- `Availability: Open to Software Development, AI, and Full-Stack Internship Opportunities.`
- `Direct Comms: shivanshrajoo@gmail.com`
- The trailing prompt line `shivansh@dtu:~$ ▋` (block cursor).

### Also changed in R5 (labels restyled, same or prescribed words)
- Removed label `DIRECT EMAIL` (the email is now a plain large mailto link).
- Copy button resting label `COPY EMAIL` → `Copy`; the confirmation wording `✓ COPIED` is unchanged.
- Terminal-theme labels replaced as instructed: `Transmission Interface` → `Send a message`; `TRANSMIT MESSAGE` → `Send message`; `TRANSMITTING...` → `Sending…`; `Message Transmitted!` → `Message sent`.
- Form field labels changed from uppercase to normal case, same words: `YOUR NAME` → `Your Name`; `EMAIL ADDRESS` → `Email Address`; `MESSAGE` → `Message`.
- The form subtitle `Send a message directly to Shivansh Raj`, the success paragraph, and the `Send another message` button keep their words unchanged.

## Chunk 4 Implementation Plan
- **SECTION_IDS & SECTION_ORDER (`lib/constants.ts` & `lib/scrollStore.ts`):**
  - Drop `HERO: 'hero'`. The 4 canonical sections are: `JOURNEY: 'journey'` (About), `PROJECTS: 'projects'`, `SKILLS: 'skills'`, `CONTACT: 'contact'`.
  - `SECTION_ORDER`: `['journey', 'projects', 'skills', 'contact']`.
  - In `scrollStore.ts`, initial `activeSection` is `SECTION_IDS.JOURNEY`. `chapterProgress` typed as `Record<string, number>` to avoid type friction with orphan files, initialized with 4 keys.
- **Scroll & Active Section Detection (`SmoothScrollProvider.tsx`):**
  - Grep audit revealed `chapterProgress` is only consumed by unmounted 3D canvas files (`HeroShaderBackground`, `Journey3DObjects`, `ProjectCarousel3D`) and `DebugHUD`. Whole-page `scrollProgress` is set by `lenis.on('scroll')` and is retained.
  - Removed the per-section GSAP `ScrollTrigger` instances in `SmoothScrollProvider` that previously tracked section scrub and active toggle.
  - Implemented an `IntersectionObserver` across the right-column section elements (`#journey`, `#projects`, `#skills`, `#contact`) with a `-20% 0px -40% 0px` rootMargin to write `activeSection` into `useScrollStore`.
  - Kept Lenis smooth scroll engine, ticker, and `scrollerProxy` fully active.
- **Unmounted Components & WebGL Teardown:**
  - Unmounted `<Scene />` from `app/layout.tsx`.
  - Unmounted `<HeroScene />` and `<ProjectsScene />` from `app/page.tsx`.
  - Created `components/sections/ProjectsList.tsx` for HTML-based project cards with `ProjectDetailOverlay` modal.
  - Simplified `Loader.tsx`: eliminated 4-video preloading gate; replaced with fixed ~800ms progress sequence that preserves the cyberpunk diagnostic aesthetic.
- **Legacy Files (all removed in Chunk 7 — list complete).**

## Chunk Log
- **Pre-Chunk Initial Inspection (2026-11-18):** Completed full baseline audit of codebase, architecture, background canvas engine, 3D WebGL scene, state management, routes, content data, and build status. `context.md` established.
- **Chunk 1: Remove Frame Background & Decouple Loader (2026-11-18):**
  - **Branch:** `redesign-gold-minimal`.
  - **Commit:** `569de4d` ("chunk 1: remove frame background, flat base").
  - Removed frame sequence canvas engine and 300 JPEG frames. Decoupled loader progress calculation.
- **Chunk 2: Palette Swap to Gold and Black (2026-11-18):**
  - **Branch:** `redesign-gold-minimal`.
  - **Commit:** `6bab6b1` ("chunk 2: gold and black palette swap").
  - Defined gold (`#F5B800`) and dim gold (`#A67C00`), removed cyan and violet tokens, updated selection, cursor, HUD, CameraRig lighting, and contact button.
- **Chunk 3: Gold Cursor Spotlight & Orange Clearance (2026-11-18):**
  - **Branch:** `redesign-gold-minimal`.
  - **Commit:** `afd881b` ("chunk 3: gold cursor spotlight and orange clearance").
  - Cleared remaining orange gradients (`#E65100`, `#FFB300`) from `ProjectDetailOverlay.tsx` and `Loader.tsx`.
  - Created `components/ui/CursorSpotlight.tsx` mounted at `z-[1]` in `app/layout.tsx` (600px radial, lerp 0.12, rAF idle cutoff, `pointer-events: none`).
- **Chunk 4: Two-Column Shell & WebGL Unmount (2026-11-18):**
  - **Branch:** `redesign-gold-minimal`.
  - **Two-Column Shell:** Built in `components/providers/MainShell.tsx`. At `lg:`, left column is sticky (`lg:sticky lg:top-0 lg:h-dvh`, 44% width), right column scrolls (54% width). Below `lg`, single column with left content on top. Container max-width 1280px with generous padding (`px-6 sm:px-12 lg:px-16`). Transparent backgrounds ensure cursor spotlight shows through.
  - **Left Column Content:** "SHIVANSH RAJ" headline with HeroScene display treatment, role line, tagline & short bio from `content/identity.ts`, resume download button, contact CTA, social links from `content/contact.ts`.
  - **Nav Rail:** Built in `components/ui/Nav.tsx`. 4 items: About, Projects, Skills, Contact. Active item displays gold text with line expanding from 32px to 64px (`w-16 bg-[#F5B800]`); inactive items display muted text with line expanding on hover. Mobile bottom dock retained with 4 items.
  - **Active Section Detection:** Removed per-section ScrollTriggers in `SmoothScrollProvider.tsx`; added `IntersectionObserver` observing right-column sections with `-20% 0px -40% 0px` rootMargin and top-of-page scroll check writing `activeSection` to store.
  - **Sections Flow:** `app/page.tsx` renders in normal document flow: About (`JourneyScene`, de-pinned), Projects (`ProjectsList`, simple HTML cards linking to `ProjectDetailOverlay`), Skills (`SkillsScene`, de-pinned), Contact (`ContactScene`, de-pinned).
  - **Constants & Store:** Removed `HERO` from `SECTION_IDS` and `SECTION_ORDER`. Default active section is `SECTION_IDS.JOURNEY`.
  - **WebGL Teardown:** Unmounted `<Scene />` from `app/layout.tsx`, `<HeroScene />` and `<ProjectsScene />` from `app/page.tsx`.
  - **Loader Decoupling:** Replaced 4-video preloading gate in `Loader.tsx` with a fixed ~800ms progress sequence preserving all diagnostic visuals. First Load JS dropped from 218 kB to 148 kB.
- **Chunk 5: Personal Photo in About & Education Consolidation (2026-11-18):**
  - **Branch:** `redesign-gold-minimal`.
  - **Assets:** Photo available at `public/images/shivansh.jpg` (1254x1254 px, 2.21 MB). Note: `public/resume.pdf` is missing on disk.
  - **About Photo:** Added personal portrait to `components/scenes/JourneyScene.tsx` using `next/image` (`width={400}`, `height={500}`, portrait 4:5, `object-cover`, sizes configured). Treated with `rounded-xl`, 1px border `rgba(245,184,0,0.3)`, and an offset gold outline frame behind it (offset 12px via `translate-x-3 translate-y-3`, shifts to 8px on hover with `duration-300`). Sits in a sub-column (~1/3 width at `lg`) beside the quote card; collapses above quote card with `max-w-xs` below `lg`.
  - **Education Data Consolidation:** Preserved old `content/journey.ts` milestone data in `context.md`. Rewrote `content/journey.ts` to export typed `educationHistory` (`EducationItem[]`) matching the displayed education cards verbatim. `JourneyScene.tsx` now renders education cards dynamically.
  - **Roadmap Adjustment:** Fonts decision moved to Chunk 6.
- **Chunk 6: Polish, Card Surfaces, JetBrains Mono & Photo Hygiene (2026-11-18):**
  - **Branch:** `redesign-gold-minimal`.
  - **Photo Hygiene:** `public/images/shivansh.jpg` was originally PNG data with `.jpg` extension (2.21 MB). Re-encoded via .NET System.Drawing into a genuine baseline JPEG at 1000x1000, 82 quality (magic bytes `FF D8 FF E0`, 181,825 bytes / ~178 KB). Deleted redundant `.png` duplicate.
  - **Card Surfaces & Token Integration:** Defined `--color-surface-card: rgba(255, 255, 255, 0.02)` and `--color-surface-card-hover: rgba(255, 255, 255, 0.04)` in `globals.css` and `tailwind.config.ts`. Replaced all heavy backdrop blurs (`backdrop-blur-xl`, `backdrop-blur-md`, `backdrop-blur-2xl`) and hardcoded dark hex backgrounds across `JourneyScene`, `SkillsScene`, `ContactScene`, `ProjectsList`, and `MainShell` with flat `bg-surface-card` and `border border-white/10`. Deleted obsolete `.glass-panel` class. Preserved backdrop-blur strictly on modal (`ProjectDetailOverlay.tsx`) and mobile dock (`Nav.tsx`).
  - **Typography (Mono):** Added `JetBrains_Mono` from `next/font/google` (`--font-mono`), exported from `app/fonts.ts`, mapped to `<html>` class in `app/layout.tsx`, and bound in `tailwind.config.ts`. Deleted unused legacy `GeistVF.woff` and `GeistMonoVF.woff`. All 60+ `font-mono` labels now render with JetBrains Mono.
  - **Projects List Hover Interaction:** Added hover dimming at `lg:` in `ProjectsList.tsx`. Non-hovered project cards dim to 60% opacity while the actively hovered card retains 100% opacity.
  - **Cursor Spotlight Constants:** Extracted inline numbers (`SPOTLIGHT_RADIUS = 600`, `SPOTLIGHT_ALPHA_CENTER = 0.07`, `SPOTLIGHT_ALPHA_MID = 0.035`, `SPOTLIGHT_LERP = 0.12`, `SPOTLIGHT_IDLE_THRESHOLD = 0.2`) to documented named constants at the top of `CursorSpotlight.tsx`.
  - **Build Verification:** Production build verified with `npm run build` — 0 errors, 0 warnings. First Load JS remains lean at 154 kB.
- **Chunk 6b: Layout Bug Fixes (Name Sizing & Skills Re-layout) (2026-11-18):**
  - **Branch:** `redesign-gold-minimal`.
  - **Left Column Name Overflow:** Set `container-inline` (`container-type: inline-size`) on identity container and `min-w-0` on `<header>` and right column in `components/providers/MainShell.tsx`. Set name headline font-size to `text-[clamp(2rem,10.5cqw,4.5rem)]` with `leading-[0.9]` and `whitespace-nowrap` per line (`SHIVANSH` / `RAJ`). Value `10.5cqw` was chosen as Syne black letterforms fill ~89% of the track width, maintaining ~11% side margin across all viewports from 375px through 1920px.
  - **Skills Section Re-layout:** In `components/scenes/SkillsScene.tsx`:
    - Header (badge, title, subtitle) stacks at full width.
    - Category filter pills form a wrapping row directly under header (`flex flex-wrap gap-2`).
    - Overview card converted to a compact, full-width responsive 3-stat bar with 1px white border divider.
    - Category cards arranged in `grid grid-cols-1 xl:grid-cols-2 gap-4`, each card `min-w-0`.
    - Card headers contain icon + wrapping title + `shrink-0` mono count tag (replacing the protruding superscript).
    - Skill pills given `max-w-full flex flex-wrap items-center justify-between gap-x-2 gap-y-1`, skill names `min-w-0 break-words`, and level tags `shrink-0`, guaranteeing zero card boundary overflow.
    - Quote card moved below category grid at full width.
  - **Verification vs Reasoning:**
    - *Verified via Real Headless Chrome (CDP)* at 375, 768, 1024, 1280, 1440, and 1920px:
      - `document.documentElement.scrollWidth <= window.innerWidth`: Passed (0px horizontal overflow at all viewports).
      - `SHIVANSH` line fits column: Verified (375px: 327px/327px, 768px: 657px/657px, 1024px: 374px/374px, 1280px: 488.9px/488.9px, 1440px+: 495.7px/495.7px).
      - Skills pills & tags overflow: 0 overflows across all 6 cards and 22 pills at every viewport.
      - Screenshots captured to temp directory: `C:\Users\HP victos\AppData\Local\Temp\screenshots\viewport-{width}.png`.
    - *Reasoned:* CSS clamp behaviors outside tested discrete breakpoints.
- **Chunk 7: Cleanup — Dead Code, Packages & Store (2026-11-18):**
  - **Branch:** `redesign-gold-minimal`.
  - **Commit:** `556ffaa` ("chunk 7: delete canvas, scenes, style-guide, uninstall three packages").
  - **Files deleted (11 component files + 2 directories + 1 doc):**
    - `components/canvas/` (entire directory): `CameraRig.tsx`, `ContactAtmosphere.tsx`, `HeroShaderBackground.tsx`, `Journey3DObjects.tsx`, `ProjectCard3D.tsx`, `ProjectCarousel3D.tsx`, `Scene.tsx`, `ScenePostProcessing.tsx`, `Skills3DConstellation.tsx` — 9 files, confirmed zero live importers via grep before deletion.
    - `components/scenes/HeroScene.tsx` — confirmed zero live importers.
    - `components/scenes/ProjectsScene.tsx` — confirmed zero live importers.
    - `app/style-guide/page.tsx` (dev-only route, `app/style-guide/` directory gone).
    - `docs/transitions.md` — 100% documented the removed 3D WebGL transitions (CameraRig lerps, shader backgrounds, 3D constellation); no live-code documentation.
  - **Packages uninstalled:** `three`, `@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`, `@types/three`. Confirmed via `npm ls three` → `(empty)`, `node_modules/three` absent (was 23.41 MB / 1015 files).
  - **Store cleanup (`lib/scrollStore.ts`):** Removed `videosLoadedCount`, `totalVideosToPreload`, `setVideosLoadedCount` (only consumed by deleted `ProjectCard3D.tsx` and old Loader video gate). Kept: `scrollY`/`setScrollY` (SmoothScrollProvider), `chapterProgress`/`setChapterProgress` (DebugHUD), `cursorState`/`cursorText`/`setCursorState` (Cursor + DebugHUD).
  - **Constants cleanup (`lib/constants.ts`):** Removed `COLORS`, `BREAKPOINTS` (zero live importers — only the now-deleted `app/style-guide/page.tsx` used them). Kept: `SECTION_IDS`, `SectionId`, `SECTION_ORDER` (Nav, DebugHUD), `LENIS_OPTIONS` (SmoothScrollProvider). Note: first cleanup attempt accidentally removed `LENIS_OPTIONS`, causing a build error — immediately restored.
  - **Comment cleanup:** Removed mention of "WebGL canvas elements" from `components/ui/CursorSpotlight.tsx`.
  - **Build sizes:** Before: 154 kB First Load JS, 6 routes. After: 154 kB First Load JS, 5 routes (style-guide gone). `three` was already tree-shaken from the bundle before deletion (0 kB bundle impact), but `node_modules/three` disk footprint (23.41 MB) is now reclaimed.
  - **Step 5 report-only findings (no changes):** GSAP (~27 kB) and Lenis (~15 kB) are actively used in SmoothScrollProvider, ProjectDetailOverlay, and Loader — both kept, deferred to Chunk 8. DebugHUD ships but returns null in production. Root dev assets (`active-theory-example.mp4`, `indiasignal_image.png`, `obsidian_image.png`) left untouched.
  - **Verification:** `npm run build` → 0 errors, 0 warnings. `npm ls three` → empty. HTTP 200 on `localhost:3006`. Route `/style-guide` gone from build output.

- **Chunk 8: Mobile Polish, Accessibility, Sharing, Audit & Final Verification (2026-11-19):**
  - **Branch:** `redesign-gold-minimal`.
  - **Mobile Risks Resolved:**
    - `JourneyScene.tsx`: Photo frame offset reduced to 8px on `<sm` (`translate-x-2 translate-y-2 sm:translate-x-3 sm:translate-y-3`) and added `overflow-hidden sm:overflow-visible` to prevent horizontal clipping down to 320px.
    - `ContactScene.tsx`: Clamped direct email font size `clamp(0.95rem, 4.6vw, 1.25rem)`, added `min-w-0` to flex parents, and applied `overflow-wrap: anywhere` fallback. Confirmed contained inside card at 320px.
    - `Loader.tsx`: Reduced padding to `px-6 py-3` on `<sm` (`sm:px-10 sm:py-4`) and responsive font scale `text-6xl sm:text-7xl md:text-8xl lg:text-9xl`. Fits cleanly at 320px.
  - **Debug HUD & Loader Taming:**
    - `DebugHUD.tsx`: Confirmed gated to `process.env.NODE_ENV === 'development'`. When compiled in production, returns `null` and button is completely absent.
    - `Loader.tsx`: Guarded with `sessionStorage` in `try/catch` to display once per browser session. Added immediate bypass for `prefers-reduced-motion: reduce`. Guarantees `isLoaded(true)` is set when skipped with zero hydration errors. (Note: first paint on returning sessions runs initial mount effect to dismiss).
  - **Metadata & Social Sharing:**
    - `app/layout.tsx`: Configured canonical `metadataBase: new URL(SITE_URL)` (`https://shivanshraj-portfolio.vercel.app`), title & description from `content/identity.ts`, OpenGraph card, Twitter `summary_large_image`, `viewport.themeColor = '#000000'`, icons, robots.
    - `app/opengraph-image.tsx`: Added dynamic Edge runtime OpenGraph image (1200x630, gold/black branding, technical brackets, Shivansh Raj, role title).
  - **Structure & Accessibility:**
    - Exactly one `<h1>`: converted `Loader.tsx` percentage counter from `<h1>` to `<div role="status" aria-live="polite">`, ensuring `MainShell.tsx` name headline is the single `<h1>`.
    - Added `<a href="#main-content">` accessible skip link in `app/layout.tsx` targeting `<main id="main-content">` in `MainShell.tsx`.
    - Added semantic `<footer>` in `app/page.tsx`.
    - Added `prefers-reduced-motion` detection in `SmoothScrollProvider.tsx` to disable smooth wheel and zero scroll duration for Lenis.
  - **Skills Card Layout Refinement:**
    - Measured at 1280px & 1440px: in 2-column mode, cards had inner width of 244px–248px (< 300px threshold), causing almost all skill pills to wrap. Per instruction, changed `SkillsScene.tsx` category grid to single column (`grid-cols-1`). Result: inner width expanded to 603px; 5 out of 6 categories now fit all skill pills on a single clean row.
  - **Performance Audit (Lighthouse Mobile against `next start`):**
    - **Performance:** 85
    - **Accessibility:** 96
    - **Best Practices:** 100
    - **SEO:** 100
    - Top audits: `layout-shifts` (initial loader transition), `color-contrast` (dark gold technical accents on pitch black), `label-content-name-mismatch`.
  - **README.md:** Re-authored to factually describe Next.js 14 stack, sections, environment variables, commands, assets, and Vercel deployment. All legacy 3D/canvas references eliminated.
  - **Browser CDP Verification (320, 375, 768, 1280, 1440px):**
    - 0px horizontal overflow across all viewports (`docScrollWidth <= window.innerWidth`).
    - `SHIVANSH` text measured via Range API: fits within column width with positive margins at all sizes (320px: 268.1px text in 272px col, 3.9px margin; 375px: 287.6px text in 327px col, 39.4px margin; 768px: 577.9px text in 657px col, 79.1px margin; 1280px: 430px text in 488.9px col, 58.9px margin; 1440px: 436px text in 495.7px col, 59.7px margin).
    - Email fully contained inside its card (`emailRight <= cardRight`).
    - DEBUG MODE button absent in production build.
    - Exactly one `<h1>` in document.
    - Saved screenshots to `C:\Users\HP victos\AppData\Local\Temp\screenshots_chunk8\`.
- **Chunk 9: Project Preview Video & Real GitHub Links (2026-11-19):**
  - **Branch:** `redesign-gold-minimal`.
  - **Files Changed:** `content/projects.ts`, `components/scenes/ProjectDetailOverlay.tsx`, `components/sections/ProjectsList.tsx`, `context.md`.
  - **Data Refactoring (`content/projects.ts`):**
    - Added `previewVideo?: string` to `Project` interface.
    - Explicit video mapping:
      - `aria`: `/videos/aria_vid.mp4`
      - `india-signal`: `/videos/ind_sig.mp4`
      - `shivantra`: `/videos/shivantra_vid.mp4`
      - `obsidian`: `/videos/obsidian_vid.mp4`
    - Real GitHub repository links:
      - `aria`: `https://github.com/itx-Shivansh/aria`
      - `india-signal`: `https://github.com/itx-Shivansh/indiasignal`
      - `shivantra`: `https://github.com/itx-Shivansh/Shivantra`
      - `obsidian`: `https://github.com/itx-Shivansh/Project_Obsidian`
    - Removed unused `ProjectMediaItem`, `ProjectMedia`, and `media: ProjectMedia[]` fields & placeholder strings.
  - **Modal Detail Overlay (`components/scenes/ProjectDetailOverlay.tsx`):**
    - Replaced "Media & Artifacts" grid with a dedicated "Project Preview" section.
    - Single video container: `aspect-video`, black background, `object-contain`, `rounded-xl`, `border border-white/10`.
    - Video attributes: `muted`, `loop`, `playsInline`, `controls`, `preload="metadata"`, `autoPlay` (only when reduced-motion not set).
    - Lifecycle: mounts strictly while modal is open, keyed by `project.id`, pauses and releases decoder (`src = ''`, `.load()`) on close/unmount. Zero leftover video elements in DOM.
    - Error handling: fallback to `<p>Preview unavailable</p>` on `onError`.
    - GitHub button: opens real repo link in a new tab with `rel="noopener noreferrer"`.
    - "Visit Live Demo" button: hidden on projects where `links.live` is `#` or empty (`aria`, `india-signal`, `shivantra`); visible strictly on `obsidian` (`https://askobsidian.vercel.app/`).
  - **Project Cards Secondary Link (`components/sections/ProjectsList.tsx`):**
    - Implemented W3C accessible card pattern: card container acts as wrapper with an absolute inset button as primary click target, and a sibling `GitHub ↗` link in the top-right header row.
    - Zero nested interactive elements (no button inside link / link inside button).
    - Card click, keyboard Enter/Space focus ring (`has-[:focus-visible]`), and hover-dimming (`lg:hover:!opacity-100`) fully preserved.
  - **Verification:**
    - `npm run lint` & `npm run build`: 0 errors, 0 warnings.
    - Grep for old media strings: 0 matches.
    - Real Headless Chrome (CDP): All 4 videos verified (`readyState: 4`, correct dimensions, zero console errors). 0px overflow at 375px and 1280px. Screenshots saved to `C:\Users\HP victos\AppData\Local\Temp\screenshots_chunk9\`.
- **Chunk 9c: Fix Preview Video Error State in Dev (2026-11-19):**
  - **Branch:** `redesign-gold-minimal`.
  - **Files Changed:** `components/scenes/ProjectDetailOverlay.tsx`, `context.md`.
  - **Root Cause Confirmed:** In React 18 Strict Mode (`next dev`), `useEffect` runs mount -> cleanup -> remount on initial render. The old cleanup handler executed `videoNode.src = ''` followed by `videoNode.load()`. Clearing the `src` attribute on an element that remains in the DOM triggers an invalid source error event (`code: 4, MEDIA_ELEMENT_ERROR: Empty src attribute`). Because the `onError` handler had no guard against empty sources, it immediately flipped `error = true`, unmounting `<video>` and permanently rendering `<p>Preview unavailable</p>`. In production (`next start`), Strict Mode is inactive, so simulated unmount never fired and videos played correctly.
  - **Fix Applied (`components/scenes/ProjectDetailOverlay.tsx`):**
    - Removed `src = ''` and `load()` from effect cleanup; retained strictly `videoNode.pause()`. Browsers automatically release decoder resources when an unmounted element is garbage collected.
    - Added guards in `handleVideoError`: ignores events where `src` is empty, ends in `/`, or `video.error` is null.
    - Wrapped `video.play()` in a promise `.catch()` handler that silently ignores benign `AbortError` and `NotAllowedError`.
    - Retained all accessibility and playback attributes: `muted`, `loop`, `playsInline`, `controls`, `preload="metadata"`, `autoPlay={!prefersReduced}`, and `aria-label`.
  - **Verification across Both Modes (`next dev` on 3011, `next start` on 3012):**
    - *All 4 projects (`aria`, `india-signal`, `shivantra`, `obsidian`):* `previewUnavailableShowing: false`, `readyState: 4`, `paused: false`, 0 leftover videos in DOM after close.
    - *Rapid reopen (3x fast close/open cycle):* `readyState: 4`, `paused: false` on every cycle.
    - *Switching project without page reload:* smooth video switch, `readyState: 4`, `paused: false`.
    - *Console errors:* 0 errors in both dev and production.
    - *Negative test:* When pointed to non-existent video `/videos/nonexistent_file_test.mp4`, properly catches 404 error and renders `<p>Preview unavailable</p>`. Reverted immediately.
- **Chunk 10: Motion.dev UI Enhancement (2026-11-19):**
  - **Branch:** `redesign-gold-minimal`.
  - **Files Changed:** `package.json`, `package-lock.json`, `lib/motion/tokens.ts`, `lib/motion/index.ts`, `components/providers/MainShell.tsx`, `components/ui/Nav.tsx`, `components/sections/ProjectsList.tsx`, `components/scenes/SkillsScene.tsx`, `components/scenes/JourneyScene.tsx`, `components/scenes/ContactScene.tsx`, `context.md`.
  - **Installed:** `motion@^14.14.0` (using imports from `motion/react`).
  - **Motion Tokens (`lib/motion/tokens.ts` & `index.ts`):** Added `motionEase` with `as const` typed cubic-bezier tuples (`cinematic`, `snap`, `enter`, `exit`) for TypeScript compatibility with Motion's `Easing` type in `Variants`.
  - **Left Column & Header (`MainShell.tsx`):** Added staggered entrance sequence for identity block (badge, h1, role, tagline), smooth hover and tap micro-interactions on CTA buttons and social links (`whileHover={{ scale: 1.03 }}`, `whileTap={{ scale: 0.98 }}`).
  - **Navigation (`Nav.tsx`):** Added shared-layout spring transitions (`layoutId="navRailActiveLine"` on desktop nav rail, `layoutId="mobileNavActivePill"` on mobile bottom dock).
  - **Projects List (`ProjectsList.tsx`):** Smooth `whileInView` entrance with staggered delay per card (`index * 0.08`), subtle card hover lift (`whileHover={{ y: -3 }}`).
  - **Skills Section (`SkillsScene.tsx`):** Animated category pill selector using `layoutId="activeSkillCategoryFilter"`, smooth grid filter transitions powered by `AnimatePresence mode="popLayout"`, interactive hover lifts on individual skill pills.
  - **About Section (`JourneyScene.tsx`):** Viewport reveal on identity intro, personal portrait subtle hover scale (`whileHover={{ scale: 1.02 }}`), and interactive hover translation on "What I Do" and Education timeline items (`whileHover={{ x: 3 }}`).
  - **Contact Section (`ContactScene.tsx`):** Animated terminal drawer opening/closing via `AnimatePresence`, copy email button label flip ("COPY EMAIL" ↔ "✓ COPIED") using `AnimatePresence mode="wait"`, interactive hover on social links and submit button.
  - **Reduced Motion:** Every animation strictly guards against `useReducedMotion()` — transitions and transforms are disabled when `prefersReduced` is active.
  - **Verification:** `npm run lint` → 0 errors, 0 warnings; `npm run build` → 0 errors; production server HTTP 200.
- **Chunk 10b: High-Impact Visual & Dynamic Spotlight Polish (2026-11-19):**
  - **Branch:** `redesign-gold-minimal`.
  - **New Components:**
    - `components/ui/SpotlightCard.tsx`: Dynamic Linear-style interactive mouse spotlight and glowing border tracking at 60fps via `useMotionValue` and `useMotionTemplate`.
    - `components/ui/CountUp.tsx`: Snappy animated numerical counters that dynamically roll up when scrolled into view.
  - **Visual Upgrades:**
    - **Background Grid:** Added subtle technical blueprint dot matrix overlay with radial fade (`[radial-gradient(rgba(245,184,0,0.07)_1px,transparent_1px)] [background-size:28px_28px]`).
    - **Identity & Name:** Double-ring radar ping on DTU badge (`animate-ping`), glowing text drop-shadow on name hover (`drop-shadow-[0_0_25px_rgba(245,184,0,0.5)]`).
    - **Project Cards:** SpotlightCard tracking with glowing project index tags (`// 01` etc.), glowing title hover drop-shadow, interactive arrow button hover states.
    - **Skills Overview:** Numbers `6` Categories and `22+` Technologies count up smoothly from 0. Individual skill pills feature glowing gold hover shadows (`shadow-[0_0_15px_rgba(245,184,0,0.25)]`).
    - **Photo & About:** Added cybernetic HUD brackets (`[ SYS // 01 ]`), offset gold outline frame glow, and spotlight card wraps.
    - **Contact & Terminal:** Full macOS terminal window styling with dot controls, live prompt with blinking cursor `▋`, and spotlight-wrapped transmission form.
  - **Verification:** `npm run lint` → 0 errors, `npm run build` → 0 errors, `next dev` responding with 200 on `http://localhost:3000`.
- **Chunk 10c: Fix Grid & Flex Layout Nesting in SpotlightCard (2026-11-19):**
  - **Branch:** `redesign-gold-minimal`.
  - **Files Changed:** `components/scenes/JourneyScene.tsx`, `components/scenes/ContactScene.tsx`, `components/scenes/SkillsScene.tsx`, `context.md`.
  - **Root Cause Confirmed:** In `JourneyScene.tsx`, the 4-item Quick Info bar had grid layout classes (`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 divide-y sm:divide-y-0 md:divide-x`) placed on the outer `SpotlightCard`. Because `SpotlightCard` wraps `{children}` in a single inner `div` to layer it above the mouse spotlights, that single `div` became the only child of the 4-column grid, causing all 4 items to collapse vertically into the first 25% column on the left.
  - **Fix Applied:**
    - `JourneyScene.tsx`: Restored the inner `<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 divide-y sm:divide-y-0 md:divide-x divide-white/10">` directly wrapping the 4 info items, spreading them horizontally across the card width.
    - `ContactScene.tsx`: Added inner `<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">` in the Direct Email card to guarantee horizontal flex alignment between email info and the copy button.
    - `SkillsScene.tsx`: Ensured all `space-y-*` layout classes are placed on direct parents of the intended child elements.
  - **Verification:** `npm run lint` → 0 errors, `npm run build` → 0 errors. Dev server live on `http://localhost:3000`.
- **R1: Redesign Foundations (2026-12-08):**
  - **Branch:** `redesign-editorial`. **Commit:** `48b4535`.
  - **What changed:** Foundations pass, not a visual redesign. Gold made alpha-aware in Tailwind (`accent.gold: 'rgb(var(--color-accent-gold-rgb) / <alpha-value>)'`, dim gold likewise) so opacity modifiers such as `border-accent-gold/30` compile; display face switched to Instrument Serif (`app/fonts.ts`, `--font-display`); `components/ui/Loader.tsx` deleted and its store gate flattened to `isLoaded: true`.
- **R1b: Verify R1, Audits, Doc Reconcile, Housekeeping (2026-12-08):**
  - **Pre-R1 backup:** `git rev-parse backup-before-R1` == `HEAD` == `48b4535` (that branch did not mark the pre-R1 state), so a real backup `backup-pre-R1` was created at `d26f0dd`.
  - **Step 1 — verification by measurement:**
    - Hard-coded hex outside token defs (`globals.css` lines 28-29): `#F5B800` → `ContactScene.tsx` ×2 (console easter-egg styles), `app/opengraph-image.tsx` ×9; `#A67C00` → `app/opengraph-image.tsx` ×1.
    - accent-gold opacity utilities: 11 distinct alpha classes in live code, all 11 present in `.next/static/css` with alpha resolved (no literal `<alpha-value>`): `/10`, `/20`, `/25`, `/30`, `/40`, `/50`, `/60`, `/70`, `/80`, `accent-gold-dim/40`, `accent-gold-dim/5`. No missing rule; styling intact.
    - Name text (`Range.getBoundingClientRect`, headless Chrome, dev and prod identical): clamp `text-[clamp(2rem,10.5cqw,4.5rem)]`, min 32px active at 320px. "SHIVANSH" text width 106.2px @320 → 172.7px @1440 (~35% of column; ~65% margin). Non-monotonic at 768px because mobile (`<768`) uses a different container width.
    - Text under 12px: 101 live DOM elements; source occurrences by file: JourneyScene 15, ContactScene 6, ProjectsList 3, ProjectDetailOverlay 2, SkillsScene 2, DebugHUD 2, Nav 2, Cursor 1.
    - Loader / stripe-move / serifFont: only `globals.css` (`@keyframes stripe-move`), `app/fonts.ts` (`serifFont` alias) and context.md history remain; no live `Loader` import.
    - Modal video (all 4 projects), `next dev` (Strict Mode) and production: readyState 4 (HAVE_ENOUGH_DATA), paused false, muted true, no "Preview unavailable", 0 console errors in the modal.
    - Overflow at 320/360/375/768/1024/1280/1440: 0 (`document.scrollWidth` == `innerWidth`); no element right edge exceeded the viewport.
  - **Step 2 — audits (report only):** terminal/system-theme copy, pill/badge + icon-square + glow-shadow counts, gold usage per section, and the chunk 10/10b/10c inventory were produced as a task report (feeds the R6 cleanup list).
  - **Housekeeping:** `.gitignore` extended with `.kiro/`, `.cursor/`, `.claude/`, `.idea/`; loader dead code removed (`@keyframes stripe-move` in `globals.css`, `serifFont` alias in `app/fonts.ts`, `isLoaded`/`setIsLoaded` store gate and its always-true branches in `MainShell.tsx`, all pure no-ops).
- **R2: Identity Column (2026-12-08):**
  - **Branch:** `redesign-editorial`. **Commit:** `140fe04`. **Files changed:** `components/providers/MainShell.tsx`, `components/ui/Nav.tsx`, `content/identity.ts`, `content/contact.ts` (+104 / −147).
  - **Copy moved to data (no words changed):** `content/identity.ts` gained `role`, `tagline`, `status.location`, `status.availability`, `ctas.primary`, `ctas.resume` (all verbatim from the former hard-coded strings); `content/contact.ts` socials reordered to GitHub, LinkedIn, Instagram to match render order. The left column now reads every visible string from `content/identity.ts` / `content/contact.ts`.
  - **Name:** one `<h1>` with `aria-label="Shivansh Raj"`; computed accessible name "Shivansh Raj" (raw text "ShivanshRaj"). Instrument Serif, normal weight, `leading-[0.95]`, `tracking-[-0.02em]`; line 1 "Shivansh" white, line 2 "Raj" gold + italic — the only gold in the name. Sizing `text-[clamp(3rem,28.6cqw,9rem)]`. The ceiling was raised from the spec's 8rem to 9rem with the owner's explicit sign-off, because the 8rem cap limited fill to ~77% at ≥1280.
  - **Measured fill** (`Range.getBoundingClientRect` text width ÷ `.container-inline` column, headless Chrome, production): 320 → 230.89/272 = 84.9%; 375 → 277.58/327 = 84.9%; 768 → 427.41/657 = 65.1% (9rem cap, single column — allowed to be smaller); 1024 → 317.47/374 = 84.9%; 1280 → 415.02/488.94 = 84.9%; 1440 → 420.75/495.67 = 84.9%. Within 80–88% at all three desktop widths; never overflows.
  - **Column rebuild (top → bottom):** DTU/Engineering badge pill, its glow and its ping dot removed; role line is plain Inter (`text-lg sm:text-xl`) off-white; tagline/bio is plain Inter 15–16px muted with `max-w-[36ch]` and the gold "real-world" underline removed; nav rail restyled to Inter `text-sm` (muted at rest, gold label + gold line for the active item, focus rings kept, glow removed); one primary button (solid gold, black text) for "Get in touch"; the resume link is a plain text link with a small download arrow; socials are plain text links (GitHub, LinkedIn, Instagram, Email) with `aria-label` + `target/rel` kept; the top strip renders the two strings as plain 13px muted with no pulse/ping.
  - **Counts (headless Chrome):** left-column gold elements 19 → 13 (`goldHeader`); nav-rail gold 6 → 6 (`goldRail`); text under 12px in header/rail/dock/status bar 6 → 0 (at every width 320–1440). Remaining gold is only "Raj", the active nav item and its line, the primary button, and focus/hover states.
  - **Verification:** `npm run lint` clean; `npm run build` ok — First Load JS for `/` = 206 kB (page 25.9 kB). Production (`next start`): `/` 200 and 0 console errors at all 6 widths; all 4 project-modal videos `readyState 4, paused false`; nav clicks scroll each section (targetTop ≈ 80); active nav item tracks About/Projects/Skills/Contact while scrolling; Tab order Skip → 4 nav → Get in touch → Resume → GitHub/LinkedIn/Instagram/Email → right column, all with gold focus rings; exactly one `<h1>`. Dev (`next dev`): `/` 200, 0 errors besides the two known dev-only warnings (SpotlightCard `PopChild` ref warning; `/images/shivansh.jpg` LCP `priority` hint); modal videos play.
  - **Screenshots (outside repo, `%TEMP%`):** before + after at 375/1024/1440 (`r2-before-*`, `r2-after3-prod-*`, `r2-after-dev-*`).
  - **Could not verify:** fill % at widths other than the six sampled; reduced-motion rendering (harness did not force the media feature). Left as-is: the nav labels (About/Projects/Skills/Contact) stay in `Nav.tsx` `NAV_ITEMS` because they are structural routing data colocated with the section IDs, not identity/contact copy.
- **R3: Projects as the Centrepiece (2026-12-08):**
  - **Branch:** `redesign-editorial`. **Commit:** `f31b729`. **Files changed:** `components/sections/ProjectsList.tsx` (rewritten), `components/scenes/JourneyScene.tsx`, `components/scenes/SkillsScene.tsx`, `components/scenes/ContactScene.tsx` (+172 / −109). Zero copy changes — all strings still come from `content/projects.ts`. `ProjectDetailOverlay.tsx` deliberately untouched (its restyle moved to R6).
  - **Step 1 baseline (production, cold load, 1440):** total transport 382,687 B = nav doc 14,264 + non-video 368,423 (16 files) + **video 0 B (0 files)**. Inside the old `ProjectsList.tsx`: `rounded-full` pills 33, gold elements 58, text under 12px 43. After R3 the same three counts are 0, 0 (rendered; 13 class-name matches are hover/focus states only) and 0.
  - **Step 2a — the gold underline was already gone.** A full-document scan for gold `text-decoration`, `border-bottom`, `box-shadow`, `background-image`, solid gold `backgroundColor` on a ≤4px element, plus `::before`/`::after` variants, found no underline anywhere. The element R2 removed was `<span className="text-accent-gold font-semibold underline decoration-accent-gold/40 underline-offset-4">real-world</span>` in the tagline (commit `140fe04`), replaced by the whole paragraph `{identity.tagline}`. Nothing left to remove in R3.
  - **Step 2b — nav rail measured, spec already met, no fix needed.** At rest (`scrollY 0`): About 64×2 `rgb(245,184,0)` op 1, Projects/Skills/Contact 32×2 `rgb(64,64,64)` op 1, radius 9999px. After clicking Projects: Projects 64 gold, the rest 32 grey. Click-cycling all four confirmed the active line is always 64px gold and the inactive lines 32px grey.
  - **Step 3 — heading typography.** Section h2s (About, Featured Work, Skills, Contact) now `clamp(2rem, 1.2rem + 2.2vw, 2.75rem)` / `tracking-[-0.01em]` / `leading-[1.1]`; measured 44px, ls −0.44px, lh 48.4px, Instrument Serif at 1440. Serif converted to Inter 600 normal-tracking under 24px: `JourneyScene` h3 "What I Do" (18px) and h3 "Education" (18px); `SkillsScene` h3 "Skills Overview" (16px), category h3 (16px), "Advanced" div (18–20px); `ContactScene` email link, h3 "Message Transmitted!" (20px), h3 "Transmission Interface" (16px). Project card titles stay serif at 24px, `letter-spacing: normal`. The h1 name and the modal were not touched. Probe now reports `serifSmall: []` — no serif under 24px remains in the four sections.
  - **Step 4 — card rebuild.** Per card: `aspect-video` video (`src` + `#t=0.1`, `preload="metadata"`, `muted loop playsInline`, `aria-hidden`, `tabIndex={-1}`, no poster, no autoplay, no controls; error or missing `previewVideo` falls back to a plain dark `bg-surface-card` surface with no error text); serif title 24px; Inter 13px role; Inter 15px hook at `max-w-[60ch]`; technologies as one Inter 13px line joined by `" · "`; links row `GitHub ↗` always and `Live ↗` only for a real URL, Inter 14px, gold `decoration`, above the overlay button. Hover/focus ring/Enter/Space/`setSelectedProject` and the W3C `inset-0` button + sibling-link structure kept. Removed: the "PROJECTS" pill, the `// 01` index tags, the gold role tag, the arrow square button, the `SpotlightCard` wrapper on these cards, all glow shadows. Surface `bg-surface-card` + `border-white/10` + `rounded-xl` + `p-5`; border → gold/40 on hover and on `has-[:focus-visible]`. Rendered gold at rest in `#projects` outside the modal: 0.
  - **Step 5 — verification.** `npm run lint` clean; `npm run build` ok; First Load JS for `/` = 207 kB (page 26.1 kB). Production (`next start -p 3210`) and dev (`next dev -p 3211`) both run in real headless Chrome (CDP), sequentially because dev and prod share `.next`.
    - `/` 200, **0 console errors** in production; dev shows 0 errors besides the same two known dev-only messages recorded in R2 (SpotlightCard `PopChild` ref warning; `/images/shivansh.jpg` LCP `priority` hint).
    - All 4 card videos: `videoWidth` 1280/1281, `readyState 4`, `err null`, `paused true` at rest — a still frame shows on every card, none blank.
    - Hover (pointer-fine): card 0 → `[false,true,true,true]`, card 1 → `[true,false,true,true]`, card 2 → `[true,true,false,true]`, card 3 → `[true,true,true,false]`; leaving returns all four to paused. Only one plays at a time. Keyboard focus plays, blur pauses.
    - `prefers-reduced-motion: reduce` (`Emulation.setEmulatedMedia`): hover and focus both leave `[true,true,true,true]`. 375px touch emulation (`hover:false`, `pointer:fine:false`): nothing plays; tapping opens the modal.
    - Clicking card 0 opens the dialog (title "ARIA – Adaptive Reasoning & Intelligent Assistant") with its own video playing; Escape closes it. `document.elementFromPoint` at each link centre returns the link itself (`hitIsLink: true`, `nested: 0`); clicking each of the 5 links logs the click and does **not** open the modal. `Live ↗` renders only on Obsidian.
    - Tab order: card 1 → its GitHub → card 2 → its GitHub → card 3 → its GitHub → card 4 → its GitHub → Obsidian Live → Skills filters, all with visible gold focus rings. A11y tree: 4 `button` "Open details for …" + 5 `link` nodes with the exact spec names, none ignored.
    - No horizontal overflow at 320/375/768/1024/1280/1440 (`scrollWidth == innerWidth` at every width). Cold-load bytes: video 74,974 B (4 requests, only `shivantra_vid.mp4` fully transferred at 74,074 B; the other three 300 B metadata-only thanks to `preload="metadata"`), non-video 368,536 B, nav 13,898 B, total 457,408 B vs the 382,687 B baseline — the delta is the one visible still frame.
  - **Screenshots (outside repo):** `C:\Users\HP victos\r3-evidence\` — after at 375/1024/1440 scrolled to Projects, plus cold-load, full-page and modal-open at 1440.
  - **Verified defect, not fixed (out of R3 scope):** the `lg` sibling hover-dimming does not apply. `lg:group-hover/projects:opacity-60` is generated correctly (`.group\/projects:hover .lg\:group-hover\/projects\:opacity-60{opacity:.6}`) but motion's `whileInView` leaves an inline `opacity: 1` on the same element, and inline styles beat the class. Reproduced at HEAD `8dbe6c9` (cards 0/1/2 at `opacity: 1`, `inlineOpacity: "1"`, siblings not dimmed when card 1 is hovered), so it is pre-existing since chunk 10, not an R3 regression. R3 preserved the markup exactly as specified; logged for R6.
  - **Could not verify:** the two dev-only warnings were not reproduced against a pristine HEAD build (a `git worktree` dev server failed to boot — `ENOENT .next/fallback-build-manifest.json`); they are attributed as pre-existing from R2's record plus the fact that neither source (SkillsScene's `AnimatePresence mode="popLayout"` + SpotlightCard, the home hero `next/image`) was touched by R3, and production logs zero console output.

- **R4: About and Education (2026-12-08):**
  - **Branch:** `redesign-editorial`. **Commit:** `a45e931`. **Files changed:** `components/scenes/JourneyScene.tsx` (rewritten, 373 → 89 lines), `context.md` (+86 / −349 combined). Layout, type and colour only — **no page copy was written or changed**. `SpotlightCard.tsx`, the left column, the modal, the blueprint grid, Projects, Skills and Contact were not touched.
  - **Step 1 baseline (production `next start -p 3210`, cold load):** screenshots `%TEMP%\r4-pre-about-{375,1024,1440}.png`. Counts identical at 375/1024/1440: `roundedFull 10`, `goldCount 71`, `tinyCount 19`, `spotlightCards 4`, `iconSquares 8`, `overflow 0`. Sub-12px samples included 11px "College", 11px "Mechanical Engineering (Automo", 11px "By Mindset", 11px "By Passion", **9px "SYS // 01"**, **9px "DTU · AE"**, 11px "I build web and mobile applica", 11px "I ideate, design, and ship pro". Headings: H1 ShivanshRaj → H2 About Me → H3 What I Do → H4×6 → H3 Education → H4×3 → H2 Featured Work → … The photo did **not** use `priority` (`fetchpriority: null`, `loading="lazy"`); rendered 302×378 @375, 155×194 @1024, 213×267 @1440 (ratio ≈ 0.798). The source `public/images/shivansh.jpg` is a 1000×1000 square, so `object-cover` had already been cropping it to 4:5.
  - **Strings location (Step 3 basis):** the stats-bar (4 items + sub-labels) and the "What I Do" grid (6 cards + descriptions) were **hard-coded in `JourneyScene.tsx`**, not in any content file → no removals were needed in `content/`. Education rows live in `content/journey.ts` (`educationHistory`, 3 rows) and are unchanged. Every removed string is archived verbatim under "Removed copy (R4 archive)" above.
  - **Step 2 — rebuild.** `id="journey"` kept. Removed entirely: the "ABOUT" pill badge (with pulsing gold dot), the "Download Resume" pill, the stats bar (4-item card), the "What I Do" grid (6 cards), the photo HUD tags "SYS // 01" / "DTU · AE", the offset gold frame, and every `SpotlightCard` wrapper in the section. Added: `priority` on the portrait; a serif-italic lead line (`clamp(1.5rem,1.1rem + 1vw,1.875rem)`, lh 1.25); Inter 16px body at `max-w-[62ch]` / lh 1.7 / `text-text-base opacity-85`; a borderless quote (`border-t` 1px `--color-rule`, serif italic 24px, attribution Inter 14px muted); and a plain `<ol>` education list (mono ≥12px muted years left, Inter 600 16px off-white institution right, Inter 14px muted degree/stream, 1px `--color-rule` hairline separators). Two-column block at `md` (photo 1/3, text 2/3), single column below with the photo first at `max-w-[16rem]`.
  - **Step 4 — verification.** `npm run lint` → "✔ No ESLint warnings or errors". `npm run build` ok → **First Load JS for `/` = 205 kB** (page 24.3 kB; down from 207 kB after R3). Run in real headless Chrome (CDP) in **both** `next dev` (3211) and production (`next start` 3210), sequentially because dev and prod share `.next`.
    - Production `/` → explicit **HTTP 200**; probe at 320/375/768/1024/1280/1440 → `overflow 0` at every width, and `roundedFull 0`, `goldCount 0`, `tinyCount 0`, `spotlightCards 0`, `iconSquares 0` at every width; **console `[]` (0 errors)**.
    - Dev `/` → 200, same clean counts; console = the 2 known dev-only SpotlightCard `PopChild` ref warnings only. **The `/images/shivansh.jpg` LCP `priority` dev warning is gone** — the portrait now uses `priority`.
    - Photo after: `fetchpriority: "high"`, `loading: null`; rendered 256×320 @320/375, 197×247 @768, 129×161 @1024, 176×220 @1280/1440 — **ratio 0.8000 exactly at every width**, no odd cropping.
    - Headings after: H1 ShivanshRaj → H2 About Me → H3 Education → H2 Featured Work → … (no skips; the "What I Do" h3 and its six h4s are gone).
    - A11y after: `olTag "OL"`, `liCount 3`; AX tree `{ role: "list", childCount: 3, childRoles: ["listitem","listitem","listitem"] }`; `{ role: "image", name: "Shivansh Raj" }` — the photo's accessible name is "Shivansh Raj". h2 44px Instrument Serif off-white; lead 30px/37.5px fw 400 **Instrument Serif** off-white.
    - Nav after: at top About 64px `rgb(245,184,0)` / others 32px `rgb(64,64,64)`; after scrolling to Projects, Projects 64 gold, About grey — the left-column nav still highlights About at the top and switches on scroll.
    - Media/animation (`r4-media.mjs`) in **both** modes: the About reveal wrapper settles to `opacity "1"` / `transform "none"` after scrolling into view (no stuck opacity); all 4 `#projects` card videos `readyState 4`, `paused true`, `err null`; clicking a card opens `[role="dialog"]` with its own video playing and no "Preview unavailable"; Escape closes it and 4 videos remain. Dev console: only the SpotlightCard warning; **production console: `[]`**.
  - **Screenshots (outside repo):** `C:\Users\HP victos\r4-evidence\` — `after-about-{375,1024,1440}.png` plus `before-about-{375,1024,1440}.png`.
  - **Grep:** components → only 3 `console.log` in `ContactScene.tsx` (the documented console easter egg); app/content/lib → no `nonexistent|TODO|FIXME|XXX|.only(|it.skip`.
  - **Could not verify (stated plainly):** (1) reduced-motion rendering was not forced via `Emulation.setEmulatedMedia` this session — the About reveal and nav were checked at default motion settings only; (2) widths between the six sampled ones were not measured; (3) the source photo's crop was proven only at the 4:5 ratio and `object-cover` behaviour, not measured per-pixel.

- **R5: Skills and Contact (2026-12-09):**
  - **Branch:** `redesign-editorial`. **Commit:** `059658b` ("R5: skills and contact"). **Files changed (6):** `components/scenes/SkillsScene.tsx` (rewritten, 283 → 45 lines), `components/scenes/ContactScene.tsx` (rewritten, 477 → 305 lines), `app/page.tsx` (footer class only), `context.md`, and **deletions** `components/ui/SpotlightCard.tsx`, `components/ui/CountUp.tsx`. Net: 257 insertions, 783 deletions. Layout, type and colour only. The only wording changes were the four terminal-theme UI labels listed in Step 3. The blueprint grid, `CursorSpotlight`, the left column, About, Projects, the modal and fonts were not touched.
  - **Step 1 baseline (production `next start -p 3210`, cold load; verified still serving pre-R5 code via `SKILLS_BADGE=True`, `TERMINAL_READY=True`, `CONNECT_NETWORK=True`, `SKILLS_OVERVIEW=True`):** screenshots outside the repo at 375/1024/1440 for Skills and Contact.
    - **Skills** (identical at 375/1024/1440): `roundedFull 11`, `goldRendered 64`, `goldClassMatches 58`, `tinyCount 28` (10px "4", "intermediate", "advanced", "3", …), `spotlightCards 8`, `iconSquares 7`.
    - **Contact:** `roundedFull 5`, `goldRendered 37`, `goldClassMatches 29`, `tinyCount 5` (10px "DIRECT EMAIL", "CONNECT & NETWORK", "YOUR NAME", "EMAIL ADDRESS", "MESSAGE"), `spotlightCards 2`, `iconSquares 1`.
    - Overflow `-15` at every width; email `fullyInside: true`. Baseline headings included `H3 Skills Overview`, six `H3` category names, `H3 Transmission Interface`.
    - **Source counts:** Skills — `rounded-full` 7, `SpotlightCard` 8, dim icon-squares 2, `text-[10px]` 2, `accent-gold` 35, `CountUp` 5. Contact — `rounded-full` 10, `SpotlightCard` 6, dim icon-squares 1, `text-[10px]` 6, `accent-gold` 45.
    - **Importers across the repo:** `SpotlightCard` — only `ContactScene.tsx` (line 8; used 201/253/329/469) and `SkillsScene.tsx` (line 7; used 152/199/205/256/262/279). `CountUp` — only `SkillsScene.tsx` (line 8; used 177/185). No other importers.
    - **Terminal/system wording in `ContactScene.tsx` (verbatim):** `Contact` badge; `[ SYSTEM : TERMINAL_READY ]`; hero spans `Let's Build` / `Something` (gold) / `Extraordinary.`; `Open to Software Development, AI, and Full-Stack Internship Opportunities.`; `DIRECT EMAIL`; `COPY EMAIL` / `✓ COPIED`; `CONNECT & NETWORK`; terminal drawer — `bash — 80x24`, `● CONNECTED`, `shivansh@dtu`, `~`, `$ shivansh --status`, `● SYSTEM STATUS: ONLINE & OPERATIONAL`, `Identity: Shivansh Raj — Software Engineer & AI Developer`, `Institution: Delhi Technological University (DTU, 2024–2028)`, `Availability: {contact.availability}`, `Direct Comms: {directEmail}`, `$ ▋`; form — `Transmission Interface`, `Send a message directly to Shivansh Raj`, `YOUR NAME`, `EMAIL ADDRESS`, `MESSAGE`, `TRANSMIT MESSAGE`, `TRANSMITTING...`, `Message Transmitted!`, `Thank you for reaching out. I'll get back to you directly at … soon.`, `Send another message`.
    - **Form wiring (described, unchanged):** `handleSubmit` calls `preventDefault()`, bails if any field is empty, derives `cleanFormId = rawFormId.trim().replace(/^https?:\/\/formspree\.io\/f\//, '')` from `process.env.NEXT_PUBLIC_FORMSPREE_ID`. If there is no id it calls `triggerMailtoFallback()` (`window.location.href = mailto:shivanshrajoo@gmail.com?subject=…&body=…`) and `sound.playSuccess()` and shows success. Otherwise it `fetch`es `https://formspree.io/f/<cleanFormId>` with `POST`/JSON → ok ⇒ success; not-ok or throw ⇒ mailto fallback + success. `copyEmailToClipboard` writes `directEmail` to `navigator.clipboard` and resets `copiedEmail` after 2500 ms.
  - **Step 2 — Skills rebuild.** `id="skills"` kept. `h2` words kept, all off-white (no gold on "Competencies"); removed the "SKILLS & COMPETENCIES" pill badge and the gold dash before the subtitle; subtitle text kept as-is. Removed: the filter pills, the Skills Overview card (incl. the `CountUp` stats and the "Advanced" box), the icon-in-square containers, the per-category count tags, the skill-level labels in the rendering (`level` values in `content/skills.ts` were **not** edited), all `SpotlightCard` use, and the quote card. The six categories now render in their existing order as a plain `<dl>`: at `md`+ a two-column row (`grid-cols-[28%_1fr]`, category left) and single column below; category `dt` Inter 600 15px off-white; skills `dd` Inter 15px off-white at ~85% joined by ` · ` and wrapping naturally; rows separated by 1px `--color-rule` hairlines with `py-5` (~1.25rem). Gold in Skills afterwards: none. All text ≥ 12px.
  - **Step 3 — Contact rebuild.** `id="contact"` kept. `h2` words kept, all off-white. Removed: the "CONTACT" pill badge, the green status dot + `[ SYSTEM : TERMINAL_READY ]`, the gold dash before the lead, the "CONNECT & NETWORK" label, and the terminal drawer and its toggle together with the state/handlers only they used. The console easter egg (the three `console.log` lines that run when `#contact` enters view) was left verbatim. Lead line → Instrument Serif italic `clamp(1.25rem,1rem + 0.8vw,1.5rem)`, off-white, no dash, same words. Email → no card, no icon circle; large mailto link in Instrument Serif `clamp(1.5rem,1.1rem + 1.2vw,2.25rem)`, off-white, `overflow-wrap: anywhere`, with a plain "Copy" text button beside it (Inter 14px muted, hover off-white), copy behaviour and confirmation wording unchanged. Links → LinkedIn/Instagram/GitHub as plain text links in a row (Inter 14px muted, hover off-white with a gold underline offset), keeping their trailing ↗, `target="_blank"` and `rel="noopener noreferrer"`; no icons/borders/pills. Form → no outer card, no icon-in-square header; heading Inter 600 18px and subtitle Inter 14px muted; labels above each field (Inter 13px muted, normal case, same words) with `htmlFor`/`id` association; inputs transparent bg, `border-white/15`, `rounded-md`, ~12px padding, no leading icons, gold border + focus ring on focus; submit solid gold with black text. All form logic, validation, Formspree/mailto, success and error states kept. Terminal-theme labels replaced and only these: `Transmission Interface` → `Send a message`; `TRANSMIT MESSAGE` → `Send message`; `TRANSMITTING...` → `Sending…`; `Message Transmitted!` → `Message sent`. Footer in `app/page.tsx` → Inter 13px muted, same words. Gold in Contact afterwards: submit button, link hover underlines, focus rings only.
  - **Step 4 — Deletions.** Removed copy archived verbatim under "Removed copy (R5 archive)" above. `grep` `SpotlightCard|CountUp` in `*.{ts,tsx}` → "No matches found", so `components/ui/SpotlightCard.tsx` and `components/ui/CountUp.tsx` were deleted. No orphaned CSS: `bg-surface-card` is still used by `ProjectsList.tsx` and `--color-bg-glass` by `DebugHUD.tsx`, so nothing was removed.
  - **Step 5 — verification.** `npm run lint` → "✔ No ESLint warnings or errors". `npm run build` ok → **First Load JS for `/` = 199 kB** (page 19.1 kB, shared 87.3 kB; down from 205 kB at the R5 baseline). Built CSS contains `.opacity-85`, `28%` and `15px`.
    - Production `/` (320/375/768/1024/1280/1440) → no horizontal scroll: `overflow -15` at every width, email `fullyInside: true` at 320 (left 24, right 240). Skills at every width: `roundedFull 0`, `goldRendered 0`, `tinyCount 0`, `spotlightCards 0`, `iconSquares 0`. Contact: `roundedFull 0`, `goldRendered 1` (only the "Send message" submit button), `goldClassMatches 9`, `tinyCount 0`, `spotlightCards 0`, `iconSquares 0`. **Console `[]` (0 errors)**.
    - Headings after: H1 ShivanshRaj → H2 About Me → H3 Education → H2 Featured Work → H3×4 projects → H2 Skills & Competencies → H2 "Let's Build Something Extraordinary." → H3 Send a message (no skips).
    - A11y after: `axDl = { role: "DescriptionList", childCount: 6, childRoles: all "none" }`; `axDt = { role: "term", name: "Programming" }`; `axFields = #name textbox "Your Name", #email textbox "Email Address", #message textbox "Message"`. Names present: 4 links (`mailto:…`, `LinkedIn ↗`, `Instagram ↗`, `GitHub ↗` — the latter three `target=_blank rel=noopener noreferrer`), 2 buttons (`Copy` type=button, `Send message` type=submit), 3 fields with `labelFor: true`. Nav: at top About 64px gold / others 32px grey; after Skills, Skills 64 gold; after Contact, Contact 64 gold.
    - Interact probe: Copy click → button text "✓ COPIED", `navigator.clipboard.readText()` = `shivanshrajoo@gmail.com` (`matches true`). Empty submit → `name.validity.valueMissing` true, no success state, **0 network requests**. Filled submit with Formspree mocked via the CDP `Fetch` domain → paused URLs `https://formspree.io/f/mrpzagbw` (×2, the real id `mrpzagbw`), `networkMocked true`, success heading "Message sent" — nothing left the machine.
    - Tab order (all with visible focus ring/outline): Skip link → About → Projects → Skills → Contact (nav) → Get in touch → Resume → GitHub → LinkedIn → Instagram → Email (hero) → project detail buttons + GitHub ↗ + Live ↗ … → Copy → LinkedIn ↗ → Instagram ↗ → GitHub ↗ → `#name` → `#email` → `#message` → Send message → end.
    - Media/animation in **both** modes: `videoCount 4`, `canvasCount 0`; at rest all `paused: true` (by design — `ProjectsList` plays on hover/focus only); after hovering the first card `{ paused: false, time ≈ 1.48 }` → hover-play works. The Skills and Contact reveal wrappers both settle to `opacity 1`.
    - Dev (`next dev` 3211) re-run → `/` 200; interact probe **console `[]` (0 errors/warnings)**; hover-play works; animations `opacity 1`; clipboard and validation pass. Dev server log clean. **The known SpotlightCard `PopChild` ref dev warning is gone** — `SpotlightCard` and its `AnimatePresence` were deleted.
  - **Screenshots (outside repo):** before `%TEMP%\r5-pre-*.png`; after `%TEMP%\r5-prod-*.png` at 375/1024/1440.
  - **Grep:** only the two prior-phase notes in `context.md` (lines 461, 555) match `nonexistent`; no live `TODO`/test markers in `components/` or `app/`.
  - **Could not verify (stated plainly):** (1) reduced-motion rendering was not forced via `Emulation.setEmulatedMedia` — animations were checked at default motion settings only; (2) widths between the sampled ones were not measured; (3) the live Formspree endpoint was deliberately not exercised — submission was verified only with the request blocked via the CDP `Fetch` domain; (4) no screenshot of the terminal drawer's live removal was captured beyond the before/after section shots.

- **R6a: visual cleanup and the project modal (2026-12-10):**
  - **Branch:** `redesign-editorial`. **Four commits:** `39198d4` ("R6a: remove blueprint grid and hover dimming" — `app/layout.tsx`, `app/globals.css`, `components/sections/ProjectsList.tsx`; 3 files, +3 / −17), `d02a489` ("R6a: simplify mobile dock" — `components/ui/Nav.tsx`; 1 file, +1 / −13), `72ba67a` ("R6a: remove custom cursor" — `app/layout.tsx` + **delete** `components/ui/Cursor.tsx`; 2 files, 137 deletions), `3e01ad7` ("R6a: project modal case-study layout" — `components/scenes/ProjectDetailOverlay.tsx`; 1 file, +123 / −95). Layout, type and colour only; GSAP kept exactly as-is (dropped in R6b). No wording changes other than the added "Close" text control in the modal.
  - **Step 1 baseline (production `next start`, cold load):** screenshots outside the repo at `%TEMP%\r6a-pre-top-{375,1024,1440}.png` and `r6a-pre-modal-{0..3}-{375,1440}.png`. Page total 254 elements; at 375: `roundedFull 9` (5 pills/badges incl. the 4 dock items + the dock shell, 4 dots), `goldRendered 7`, `glowShadowCount 0`, `tinyCount 0`, `utilUse { glowClass 0, gradient 0, technicalGrid 0, glassPanel 0 }`; at 1440 the same minus the dots. Overflow `-15` at every width. **`cursorState`/`cursorText` readers:** only `components/ui/Cursor.tsx` (`{ cursorState, cursorText, setCursorState, selectedProject }`); no other component reads them. **`data-cursor-text` setters:** `Cursor.tsx` itself plus `data-cursor`/`data-cursor-text` attributes across the left column and sections (left in place — harmless, reported for a later cleanup). **`ProjectDetailOverlay` structure before R6a:** headings "Capabilities & Highlights" (or `project.sectionTitle`), "Architecture & Engineering Highlights", "Project Preview"; a capabilities list and a `<ul>` of architecture highlights; **focus handling that already existed:** `role="dialog"`, `aria-modal="true"`, `aria-labelledby="project-detail-title"`, Escape-to-close, backdrop-click close, and the `keydown` Tab handling. **Focus-move-on-open, a real focus trap and focus-return-to-trigger did NOT exist** — they were added in R6a.
  - **Step 2 — blueprint grid and hover dimming.** Removed the fixed dot-grid overlay `<div>` in `app/layout.tsx` and deleted the `.bg-technical-grid` block from `globals.css` (grep confirmed zero users); `CursorSpotlight` untouched. In `ProjectsList.tsx` removed the `lg:group/projects` sibling wrapper and the `lg:group-hover/projects:opacity-60` / `lg:hover:!opacity-100` classes; kept the motion entrance, hover-play video, gold hover border and focus rings.
  - **Step 3 — mobile dock.** Removed the `motion.span layoutId="mobileNavActivePill"` active chip so the active item is gold text only; the radar dots and dock glow shadows were already gone since R2 `140fe04`. Kept the `bg-[#0c0c0e]/90 backdrop-blur-xl` shell, the four items, the active-section behaviour and the `focus-visible:ring-1 ring-accent-gold` rings; labels are 12px.
  - **Step 4 — custom cursor removal.** Deleted `components/ui/Cursor.tsx` and unmounted `<Cursor />` from `app/layout.tsx`. The `document.documentElement.style.cursor = 'none'` it set is gone, so the native cursor shows. Proved in headless Chrome: `document.documentElement.style.cursor` is empty, `getComputedStyle(document.body).cursor` = `"auto"`, `html` = `"auto"`, and link / nav button / project card button / button are all `"pointer"` — never `"none"`. **Revert instructions:** `git checkout 72ba67a^ -- components/ui/Cursor.tsx`, then re-add `import Cursor from '@/components/ui/Cursor'` and the `<Cursor />` mount in `app/layout.tsx`. The `data-cursor-text` attributes and the `cursorState`/`cursorText` store fields were intentionally left in place (harmless).
  - **Step 5 — the project modal.** All behaviour kept: portal to `document.body`, Lenis stop/start, body+html scroll lock, Escape and backdrop-click close, GSAP enter/exit unchanged, the keyed video with Strict-Mode-safe cleanup and error guard, hidden Live button when `links.live` is empty/`'#'`, `rel`/`target` on external links, the dialog scrolling inside itself. Restyle: backdrop `bg-black/80` + `backdrop-blur-md` (`rgba(0,0,0,0.8)` / `blur(12px)`); dialog `max-w-[56rem]` / `bg-[#050505]` / `border-white/10` / `rounded-xl` / `p-5 sm:p-8`, `max-h-[85dvh]` and `overflow-y-auto`; close control is plain text "Close" (Inter 14px muted, hover off-white, gold focus ring); title Instrument Serif `clamp(1.75rem,1.2rem + 1.6vw,2.5rem)` (28px@375 → 40px@1280/1440) `tracking-[-0.01em]`; role line Inter 15px muted; hook Inter 17px off-white 85% at `max-w-[62ch]`; preview video full-width `aspect-video`; technologies as one Inter 14px muted line joined by `" · "` (no chips); GitHub ↗ a plain Inter 14px muted link (hover off-white with gold underline offset) and Live the only gold element (solid gold button, black text) — present on Obsidian only. Capabilities: heading Instrument Serif 24px; rows separated by 1px `--color-rule` hairlines with `py-5`; title Inter 600 16px; description Inter 15px muted `max-w-[62ch]`; keyConcepts one Inter 13px muted line joined by `" · "`; icon glyphs, icon squares, pills and boxes removed. Architecture highlights: heading Instrument Serif 24px; plain `<ul>`, Inter 15px, hairline-separated. **Added:** focus moves into the dialog on open (the Close button), a Tab/Shift+Tab focus trap, and focus-return to the exact opening card button.
  - **Two defects found by verification and fixed inside commit `3e01ad7`** (which is why the modal commit was amended): (1) Escape did not close the Obsidian modal once focus was on the `<video controls>` — a capture-phase `keydown` listener was added, but the probe proved Chrome **never dispatches the Escape keydown to the DOM at all** while the native media UI holds keyboard focus (`keysSeen []`), so the fix was to give the decorative preview `tabIndex={-1}` and drop `video` from the modal's focusable selector — the video stays mouse-controllable via `controls` but never traps the keyboard; (2) focus did not return to the opening card button because `MainShell` sets `<main>` to `invisible` while the modal is open, so `document.activeElement` was already `<body>` when the effect ran — the cleanup now falls back to resolving the exact button by `aria-label="Open details for <title>"`.
  - **Step 6 — verification.** `npm run lint` → "✔ No ESLint warnings or errors". `npm run build` ok → **First Load JS for `/` = 199 kB** (page 19 kB; shared 87.3 kB). Run in real headless Chrome (CDP, `r6a-verify.mjs`) against **production** (`next start -p 3214`) and **dev** (`next dev -p 3216`), sequentially because dev and prod share `.next`.
    - Production `/` → **HTTP 200**, **console `[]` (0 errors/warnings)**. No horizontal overflow at 320/375/768/1024/1280/1440 (`docOverflow -15` at every width — the document never exceeds the viewport). Top at 375: `roundedFullPillsBadges 5` (the dock), `roundedFullDots 4` (dock icons/e.g.), `goldRendered 7`, `glowShadowCount 0`, `tinyCount 0`, `utilUse` all 0. Mobile dock at 375: 4 items, About `rgb(245,184,0)` at 12px, other three `rgb(163,163,163)` at 12px, `dots 0`, `shadows 0`.
    - Cursor: `style.cursor` empty, body `auto`, html `auto`, link/navButton/cardButton/button `pointer`.
    - Card hover at 1440: in-view cards stay `opacity "1"` (`["1","1","0","0"]`, the two trailing zeros being pre-`whileInView` entrance state, not dimming), inline opacity `"1"`; hover-play works (first card `paused false`, `readyState 4`; the other three paused, `readyState 4`). `hoverMediaMatches true`.
    - Each of the 4 modals × 375/1280/1440: `docOverflow 0`, `dialogOverflow 0`, `innerOverflow 0`; `role="dialog"`, `aria-modal="true"`, `aria-labelledby="project-detail-title"` (= the title); dialog `maxWidth 896px` (=56rem), `backgroundColor rgb(5,5,5)`, backdrop `rgba(0,0,0,0.8)` / `blur(12px)`; video `readyState 4` / `paused false` with the right `src`; on open `document.activeElement` = the Close button; heading order H2 title → H3 section headings → H4 capability titles (no skips); inside-dialog `roundedFull 0` / `tinyCount 0` / `glowShadowCount 0`, `goldRendered` 0 except Obsidian 1 (the Live button); GitHub href + `target=_blank rel="noopener noreferrer"` correct on all four; Escape closes, backdrop click closes, body+html overflow locked on open and restored on close, Lenis stopped on open and restarted on close with `scrollY` unchanged (e.g. 3902→3902).
    - Focus: on open `activeElement` is the Close button; Tab ×25 → `tabAllInside true` (25/25) and Shift+Tab ×5 → `shiftTabAllInside true`, every modal at every width; after close `activeElement` is the opening card's `button[aria-label^="Open details"]` (e.g. "Open details for Obsidian").
    - Dev `/` → 200; all four modals close on Escape and backdrop click; videos reach `readyState 4` / `paused false`. A focused dev probe (`r6a-console-probe.mjs`, 6 s settle) → **console `[]` (0 errors)**. The full dev sweep initially logged 4 × `net::ERR_CACHE_OPERATION_NOT_SUPPORTED` + 4 × "Video play warning: NotSupportedError" — an artifact of the harness closing/navigating while the dev-served video request was still in flight (dev serves the mp4 on demand and more slowly); with the request allowed to finish the video loads cleanly (`readyState 4`, `error null`, correct `currentSrc`) and the console is empty.
    - **Grep:** `nonexistent|TODO|FIXME|XXX|testMarker|__TEST__` in `*.{ts,tsx,js,jsx,css}` → no matches.
  - **Screenshots (outside repo):** after in `C:\Users\HP victos\AppData\Local\Temp\` — `r6a-after-top-{320,375,768,1024,1280,1440}.png` and `r6a-after-modal-{0..3}-{375,1280,1440}.png`; before in the same folder (`r6a-pre-*.png`); dev screenshots as `r6a-after-dev-*.png`.
  - **Could not verify (stated plainly):** (1) reduced-motion rendering was not forced via `Emulation.setEmulatedMedia` — the modal/layout were checked at default motion settings only; (2) widths between the six sampled ones were not measured; (3) the Escape-on-`<video controls>` case is fixed only for keyboard focus via Tab — if a user *clicks* the native video controls and then presses Escape, Chrome may still swallow the key before the DOM (browser-level behaviour, no DOM event to hook); (4) `git diff --stat` and `git status` were captured before each commit but the four commits are the amended modal commit plus three earlier ones, so the exact reported hashes are the post-amend values.

- **R6b: drop GSAP, Lenis own rAF, modal motion, video pause control (2026-12-10):**
  - **Branch:** `redesign-editorial`. **Four commits (new commits only, no amend/rebase):** `7b9f56a` ("R6b: drive Lenis from its own rAF loop" — `components/providers/SmoothScrollProvider.tsx`; 1 file, +12 / −35), `a41e252` ("R6b: modal enter/exit with motion" — `components/scenes/ProjectDetailOverlay.tsx`; 1 file, +218 / −199), `71166b3` ("R6b: modal video pause control" — `components/scenes/ProjectDetailOverlay.tsx`; 1 file, +35), `2a1e841` ("R6b: remove gsap" — `README.md`, `components/providers/MainShell.tsx`, **delete** `lib/motion/index.ts`, `lib/motion/tokens.ts`, `package-lock.json`, `package.json`; 6 files, +5 / −153). Net `3d019d0..HEAD`: 8 files, +270 / −387. Nothing pushed, nothing merged.
  - **Step 1 baseline (pre-R6b, `3d019d0`).** Every reference to gsap / ScrollTrigger / `lib/motion`: `SmoothScrollProvider.tsx` (`import { gsap, ScrollTrigger } from '@/lib/motion'`; `gsap.ticker.add(updateRaf)`, `gsap.ticker.lagSmoothing(0)`, `ScrollTrigger.update()`, `ScrollTrigger.scrollerProxy(document.body, …)`, `ScrollTrigger.refresh()` ×2, `gsap.ticker.remove(updateRaf)`); `ProjectDetailOverlay.tsx` (`import { gsap, ease, duration } from '@/lib/motion'`; `gsap.to` ×2, `gsap.fromTo` ×2); `MainShell.tsx` (`import { motionEase } from '@/lib/motion'`); `lib/motion/index.ts` (`import gsap from 'gsap'`, `import { ScrollTrigger } from 'gsap/ScrollTrigger'`, `gsap.registerPlugin(ScrollTrigger)`, `fadeUp`, `sectionTimeline`, re-exports `{ gsap, ScrollTrigger, ease, motionEase, duration, stagger, delay }`); `lib/motion/tokens.ts` (defines `ease`, `motionEase`, `duration`, `stagger`, `delay`, `easingCSS`, `durationMS`); `tailwind.config.ts` (`import { easingCSS, durationMS } from './lib/motion/tokens'`). `@gsap/react@^2.1.1` and `gsap@^3.12.5` were in `package.json` but **no source file imported `@gsap/react` / `useGSAP`** (dead dependency). `lib/motion/tokens.ts` must stay — `tailwind.config.ts` imports `easingCSS`/`durationMS`.
  - **Lenis before:** created with `{ duration: 1.65, easing: t => Math.min(1, 1.001 - 2**(-10t)), smoothWheel: true, wheelMultiplier: 1, touchMultiplier: 1.5, smoothTouch: false }` (duration 0 / `smoothWheel false` under reduced motion); driven by `gsap.ticker.add(updateRaf)` with `lagSmoothing(0)` and removed via `gsap.ticker.remove(updateRaf)`; `lenis.on('scroll')` called `ScrollTrigger.update()` + the store; a `ScrollTrigger.scrollerProxy(document.body, …)` + `ScrollTrigger.refresh()` wired it, with a debounced `refresh()` on resize/orientationchange.
  - **Modal before (GSAP):** enter = backdrop `gsap.fromTo(overlay,{opacity:0},{opacity:1,duration:duration.base,ease:ease.enter})` + dialog `gsap.fromTo(content,{opacity:0,y:50,scale:0.95},{opacity:1,y:0,scale:1,duration:duration.slow,ease:ease.snap,delay:0.05})`. Exit = `handleClose` ran `gsap.to(content,{opacity:0,y:30,scale:0.95,duration:duration.base,ease:ease.exit})` and `gsap.to(overlay,{opacity:0,duration:duration.base,ease:ease.exit,onComplete:()=>{lenis.start();onClose()}})`; focus-return + scroll-lock release lived in the effect cleanup (ran when `project` cleared): `body/html overflow=''`, then `requestAnimationFrame(()=>trigger.focus())`.
  - **First Load JS for `/` before:** 199 kB (page 19.1 kB, shared 87.3 kB).
  - **Wheel baseline (real headless Chrome, one CDP `mouseWheel` deltaY 300 at page centre, `scrollY` sampled every 16 ms for 1.5 s):** production finalY **300**, settle **1265 ms**, **58** distinct → **eased**; dev finalY **300**, settle **1265 ms**, 58 distinct → eased.
  - **Step 2 — Lenis own rAF (`7b9f56a`).** `SmoothScrollProvider.tsx` creates Lenis in the effect and drives it with `let rafId = requestAnimationFrame(function raf(t){ lenis.raf(t); rafId = requestAnimationFrame(raf) })`; cleanup does `cancelAnimationFrame(rafId); lenis.destroy(); lenisRef.current=null; setLenis(null)`. Removed `gsap.ticker`, `lagSmoothing`, ScrollTrigger registration / `scrollerProxy` / `refresh` and the resize `refresh`. Kept every Lenis option, the store updates, the active-section IntersectionObserver, reduced-motion handling, `scrollToSection`, resize/orientation handling and the debug keypress. Strict-Mode-safe (create → destroy → re-create leaves one live instance + one loop).
  - **Step 3 — modal enter/exit with motion (`a41e252`).** `ProjectDetailOverlay.tsx` imports `{ AnimatePresence, motion, useReducedMotion } from 'motion/react'` and `motionEase` from `@/lib/motion/tokens`. Dialog wrapped in `<AnimatePresence onExitComplete={handleExitComplete}>`, still portalled to `document.body`, `key={project.id}`. Backdrop `opacity 0→1` 0.25 s `ease.enter`; dialog `opacity 0→1, y 24→0` 0.35 s `ease.snap`; exit reverse 0.2 s `ease.exit`. Reduced motion: opacity only, no transform, 0.01 s. Kept: Escape, backdrop click, the keyed video with Strict-Mode-safe cleanup + error guard, the hidden Live button when `links.live` empty/`'#'`, focus-move-on-open, the focus trap, focus-return to the exact opening card button, the body scroll lock, Lenis stop/start. The key trap is removed as soon as closing begins; the scroll lock is released and Lenis restarted in `onExitComplete`; the video is paused as soon as closing begins. **Old vs new close order (reported as requested): equivalent — the old code restarted Lenis + released the lock + returned focus at the end of the fade (GSAP `onComplete` → `onClose()` → effect cleanup); the new code does the same in `onExitComplete`. No behaviour was changed.**
  - **Step 4 — pause control (`71166b3`).** Text button below the video, Inter 13px muted (hover off-white, gold focus ring), label "Pause preview" while playing / "Play preview" while paused, driven by the video's own `play`/`pause` events; hidden when `error` or no `previewVideo`; video attributes unchanged.
  - **Step 5 — remove gsap (`2a1e841`).** `npm uninstall gsap @gsap/react` (the only `package.json`/`package-lock.json` change in the task). `npm ls gsap` → `└── (empty)`. `lib/motion/index.ts` deleted (grep: zero importers). `lib/motion/tokens.ts` kept, trimmed to the three still-imported exports (`easingCSS`, `motionEase`, `durationMS`); `MainShell.tsx` repointed `@/lib/motion` → `@/lib/motion/tokens`. `git grep -E "gsap|ScrollTrigger|@gsap"` over the repo (excl. `node_modules`, `.next`, this file) → **no matches**.
  - **Step 6 — verification.** `npm run lint` → "✔ No ESLint warnings or errors". `npm run build` ok → **First Load JS for `/` = 155 kB** (down from 199 kB — GSAP's ~44 kB removed).
    - Production (`next start -p 3220`) and dev (`next dev -p 3221`) in real headless Chrome (CDP, Chrome 158), sequentially (they share `.next`): `/` → **HTTP 200**. Production console **`[]` (0 errors)** before and after opening/closing every modal. Dev console's only entry is a **pre-existing** hydration warning on the hero `<h1>` (motion's SSR initial `opacity:0;transform:translateY(14px)` vs client `opacity:1`) — not introduced by R6b (`MainShell.tsx`'s `itemVariants` are byte-identical at `3d019d0`; R6b only repointed its import) and absent in production.
    - **Wheel (R6b):** production finalY **300**, settle **1281 ms**, 58 distinct → eased; dev finalY **300**, settle **1264 ms**, 58 distinct → eased. A single 300 wheel moves 300 px in both — **not doubled**, so exactly one Lenis loop (two instances would double the distance).
    - No horizontal overflow at 320/375/768/1024/1280/1440 (overflow 0 at every width, dev and prod).
    - Nav: 4 desktop items; clicking each scrolls its section to `top 80` and the gold active item switches (About→journey, Projects→projects, Skills→skills, Contact→contact), dev and prod.
    - 4 modals × (dev, prod): enter completes (backdrop opacity 1, dialog transform `none`); video `readyState 4` playing with correct `src`; Escape closes; backdrop click closes; body+html overflow `hidden` while open and released after the exit (`hidden auto` / `visible`); Tab ×25 never leaves the dialog; focus returns to the opening card's `button[aria-label="Open details for <title>"]`; opening A (ARIA) then B (Obsidian) works. `scrollY` after close equals the open-time `scrollY` for ARIA (1153) and India Signal (1594); Shivantra 2381→2376 (−5) and Obsidian 2848→2839 (−9) — a single sub-perceptual 5–9 px step, identical in dev and prod, being the focus-return scroll-into-view nudge (same code path as pre-R6b), not a Lenis issue. (A synthetic *focus-less* click can show a larger ~240 px move, but that is the **open-time** `focus()` scroll-into-view and also pre-existing.)
    - Pause button: "Pause preview" while playing → "Play preview" after click (video `paused:true`) → "Pause preview" after click (resumes); keyboard Enter → "Play preview" (paused), Space → "Pause preview" (playing).
    - Reduced motion (`Emulation.setEmulatedMedia` `prefers-reduced-motion: reduce`): modal enters with no transform (inner transform `none` from the first sample); video does not autoplay and the button reads "Play preview"; wheel is not smoothed (finalY 300, settle ~66 ms, 2 distinct → not eased).
  - **Grep:** `nonexistent|TODO|FIXME|XXX|testMarker|__TEST__` in `*.{ts,tsx,js,jsx,css}` → only the pre-existing `context.md` history lines; no live markers in `components/` or `app/`.
  - **Could not verify (stated plainly):** (1) the pre-R6b build's `scrollY`-preservation was not measured by running it (the old modal code is replaced) — the close-order comparison above is from reading the `3d019d0` source, not a running baseline; (2) Lighthouse, contrast ratios, Vercel Analytics, `opengraph-image` and the untracking are R6c, not run here; (3) a real user's mouse click does not trigger the harness's explicit `focus()`, so the open-time scroll shift the harness causes is not necessarily user-visible.

- **R6c: final polish before deploy — DONE (2026-12-10).** Branch `redesign-editorial`. **Five code commits + this docs commit (no amend/rebase):** `b7c87e5` ("R6c: focus return without scroll shift, hydration fix" — `MainShell.tsx`, `ContactScene.tsx`, `JourneyScene.tsx`, `ProjectDetailOverlay.tsx`, `SkillsScene.tsx`, `ProjectsList.tsx`; 6 files, +17 / −8), `c3b8b6c` ("R6c: contrast pass" — `ProjectDetailOverlay.tsx`; 1 file, +1 / −1), `6a310f0` ("R6c: add Vercel Analytics" — `app/layout.tsx`, `context.md`, `package.json`, `package-lock.json`; 4 files, +50), `47a0974` ("R6c: restyle share image" — `app/opengraph-image.tsx`; 1 file, +14 / −64), `137a274` ("R6c: untrack dev assets, sync README" — `.gitignore`, `README.md`, and `git rm --cached` of `active-theory-example.mp4`, `indiasignal_image.png`, `obsidian_image.png`; 5 files, +9 / −1, three `delete mode`). Nothing pushed, nothing merged.
  - **Step 0 — checkpoint.** `git branch --show-current` → **`redesign-editorial`**; `git status` → **clean**; `git log -6 --oneline` → HEAD **`ed63097`** (docs: log R6b) → `2a1e841` → `71166b3` → `a41e252` → `7b9f56a` → `3d019d0`. First Load JS for `/` **155 kB**. "Before" screenshots outside the repo in `C:\Users\HP victos\r6c-screenshots\` (`before-375-top.png`, `before-375-contact.png`, `before-1440-top.png`, `before-1440-contact.png`).
  - **Step 1a — focus-return scroll shift.** Before the fix, closing a modal left the page a few px off: **Shivantra 2381 → 2376 (−5)**, **Obsidian 2848 → 2839 (−9)**, while ARIA and India Signal were exact. The close path resolved the opening card button and called `focus()` with no options, so the browser scrolled the focused element into view. Fixed by `focus({ preventScroll: true })`. After the fix, in **both dev and production**, `scrollY` after close equals `scrollY` before open **exactly** for all 4 projects — **ARIA 1180, India Signal 1760, Shivantra 2387, Obsidian 3015** — for Escape close and backdrop close alike.
  - **Step 1b — dev-only hero `<h1>` hydration warning.** Reproduced: React logged a hydration prop mismatch on the hero `<h1>` — the **server HTML carried motion's `initial` `style="opacity:0;transform:translateY(14px)"`** while the **client's first render produced `opacity:1`**. It only appeared when `prefers-reduced-motion: reduce` was emulated **before the first navigation** (a plain load, a hard refresh and later navigations were clean). **Cause:** `useReducedMotion()` reads a client-only media query, so any branch of `initial` / `hidden` on it fed a client-only value into the SSR markup. Seven such places across six files (`MainShell.tsx`, `ContactScene.tsx`, `JourneyScene.tsx`, `ProjectDetailOverlay.tsx`, `SkillsScene.tsx`, `ProjectsList.tsx`). **Fix (small):** `initial` / `hidden` are now constant; reduced motion is honoured only through a zero-length transition on `visible`. The entrance animation and the reduced-motion behaviour are unchanged. Dev console is clean afterwards and production was and remains clean.
  - **Step 2 — contrast pass.** Real headless Chrome, production, at 1440 and 375; every visible text node and every input placeholder, colours resolved + semi-transparent colours composited against the effective background (page background black; the spotlight tint treated as black). **Before → after failing pairs: 0 → 0** (no text on the page was below threshold). 1440: **106 text nodes, 0 skipped, 0 failing**; 375: **106 nodes, 0 failing**; modal surface for all 4 projects at 375 and 1440: **0 failing**. Placeholders (3) all `#9A958A` on black = **7.04:1**. Lowest pair **7.04:1** (`--color-text-muted-editorial`). Gold button text (**black on gold `#F5B800`**) **11.74:1** (need 4.5); focus ring (**gold on black**) **11.74:1** (need 3); hairline border (informational) 17.2:1. The only latent fix was the modal's video-error fallback `text-neutral-500` (#737373 = **4.43:1**) → `text-neutral-400`; the gold value, layout and copy were not changed.
  - **Step 3 — Vercel Analytics (`@vercel/analytics@2.0.1`).** `npm install @vercel/analytics`; the package's own `exports` map ships a `./next` entry (`./dist/next/index.mjs`), so the App Router import path is **`import { Analytics } from '@vercel/analytics/next'`**. The component is added exactly once, as the last child of `<body>` in `app/layout.tsx`. No Speed Insights, no config files. **Dev console (all EXPECTED, dev-only):** `[Vercel Web Analytics] Debug mode is enabled by default in development. No requests will be sent to the server.` plus `Running queued event` / `[view]` debug lines; the script is loaded from `https://va.vercel-scripts.com/v1/script.debug.js` (HTTP 200). **Local production console (both EXPECTED on localhost):** `Failed to load resource: … 404 (Not Found)` for `http://localhost:3000/_vercel/insights/script.js` and `[Vercel Web Analytics] Failed to load script from /_vercel/insights/script.js. Be sure to enable Web Analytics for your project and deploy again.` — the endpoint only exists on Vercel. Page rendered and worked normally; CLS **0.0031** (font swap only) — the component injects only a hidden `<script>`, no DOM and no layout shift. **The code alone does NOT turn analytics on: Web Analytics must also be enabled for the project in the Vercel dashboard (Project → Analytics tab).**
  - **Step 4 — social share image.** `app/opengraph-image.tsx` restyled to 1200×630, pure black, "Shivansh" off-white (`#EDE8DD`) over "Raj" gold (`#F5B800`), the role line from `content/identity.ts` (`identity.role`) in muted off-white (`#9A958A`) below, nothing else — no brackets, grid, decorative shapes, packages or font files. Runtime kept (`export const runtime = 'edge'`). Fetched `/opengraph-image` in a production run → **HTTP 200**, `content-type: image/png`, 24475 bytes, header **`89 50 4E 47 0D 0A 1A 0A … 00 00 04 B0 00 00 02 76`** = a valid **1200×630** PNG. Rendered HTML metadata: `metadataBase` resolves `og:image` to `https://shivanshraj-portfolio.vercel.app/opengraph-image?e6f8944f29e9f4f4` (1200×630, image/png), `twitter:card` = `summary_large_image`, `twitter:image` = `.../opengraph-image`. Copy saved outside the repo at `C:\Users\HP victos\r6c-assets\opengraph-image.png`.
  - **Step 5 — repo hygiene and README.** `git rm --cached active-theory-example.mp4 indiasignal_image.png obsidian_image.png` (files left on disk — verified present) and the three names added to `.gitignore`; `content-brief.md` left tracked. No code references the three assets (only `.vercelignore` and prior `context.md` history). **Note: the files remain in git history, so the repo's size on GitHub does not shrink.** `README.md` synced with the final state (real stack incl. `Instrument Serif (display) / Inter (body) / JetBrains Mono (mono)`, real sections, commands, `NEXT_PUBLIC_FORMSPREE_ID`, analytics via Vercel); stale content removed.
  - **Step 6 — final verification.** `npm run lint` → "✔ No ESLint warnings or errors". `npm run build` ok → **First Load JS for `/` = 155 kB** (page 19 kB, shared 87.3 kB; `/opengraph-image` dynamic 0 B). **Lighthouse mobile** (`npx lighthouse`, same Chrome, production, nothing added to the repo), run twice → Performance **89 / 89**, Accessibility **100**, Best Practices **96**, SEO **100** (previous **85 / 96 / 100 / 100**). Top 3 remaining issues: (1) **LCP 3.5 s** (score 0.62 — the mobile-throttled hero heading; the single biggest drag on Performance); (2) **Total Blocking Time 130 ms** (score 0.96); (3) **`errors-in-console` — the `/_vercel/insights/script.js` 404**, which is what drops Best Practices 100 → 96 **on localhost only** (the endpoint exists on Vercel). Opportunities: render-blocking ~160 ms, unused JS ~22 KiB, legacy JS ~11 KiB. **Reduced-motion full-page pass (`Emulation.setEmulatedMedia`), dev and prod:** h1 entrance does not move (first == last `{opacity:1, transform:'none'}`); all section transforms `none`; all 4 project-card videos `paused:true, autoplay:false`; modal video `paused:true, autoplay:false, currentTime:0` and the button reads "Play preview"; Lenis does not smooth (a real 300 px wheel → 2 distinct values, ~33–49 ms, vs **58 distinct / 1409 ms** for the same wheel under normal motion — eased); no console errors. **Console:** 0 errors in production (the expected analytics 404 listed separately) and 0 in dev (dev reduced-motion loads emit only motion's own dev-only informational notice). **No horizontal overflow** at 320/375/768/1024/1280/1440 (0 px at every width, dev and prod). **All 4 modals re-checked (dev and prod):** video plays (`readyState 4`), Escape and backdrop close, Tab×25 stays inside, focus returns to the exact `Open details for <title>` button, and `scrollY` is preserved **exactly** (ARIA 1180, India Signal 1760, Shivantra 2387, Obsidian 3015). "After" screenshots outside the repo in **`C:\Users\HP victos\r6c-screenshots\`** (`after-375-top.png`, `after-375-contact.png`, `after-1440-top.png`, `after-1440-contact.png`).
  - **Step 7 — this log entry**, R6c marked DONE (line 178), and the pre-deploy checklist below.

- **Pre-deploy checklist (owner actions) — required before merging `redesign-editorial` to `main`:**
  1. **Push the branch** (`git push -u origin redesign-editorial`) to get a Vercel preview deployment.
  2. **Check `NEXT_PUBLIC_FORMSPREE_ID` is set for the *Preview* environment, not only Production** — otherwise the contact form falls back to `mailto:` on the preview.
  3. **Enable Web Analytics in the Vercel dashboard** (Project → Analytics tab). The code alone does not turn it on; without it `/_vercel/insights/script.js` 404s.
  4. **Open `/opengraph-image` on the preview** and **paste the preview URL into a chat app** to confirm the link preview renders (name, role, gold surname).
  5. **Test on a real phone** — nav, project modals, the contact form, and the resume download.
  6. **Only then merge to `main`.**

- **Could not verify R6c (stated plainly):** (1) the Lighthouse 404 console error and the Best Practices 96 are measured on **localhost**, where `/_vercel/insights/script.js` legitimately 404s — the score cannot be confirmed at 100 until the branch is deployed to Vercel (the checklist above covers this); (2) the "before" hydration warning's exact console string was captured live but reproduced **only** with reduced-motion emulated before navigation, so a plain reload never shows it; (3) contrast was computed by the harness's own resolver (an independent 106-node audit confirmed the same counts, but a second, external contrast tool was not run); (4) the share-image preview was inspected as a PNG download, not as a rendered link card in a real chat client (owner action above).


## Known Layout Risks (Step 3 Audit)
- **All Previous Risks Resolved in Chunk 8:**
  - `JourneyScene.tsx`: Photo frame offset reduced on mobile with overflow clipping.
  - `ContactScene.tsx`: Email font-size clamped and `overflow-wrap: anywhere` enabled.
  - `Loader.tsx`: Counter box padding & typography scaled down for `<= 320px`.
