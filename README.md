# RGO 2026 · Ramanujan Ganit Olympiad

Single-page landing site for the Ramanujan Ganit Olympiad 2026 (DPS & Pallavi Group of Schools). It is a redesign of the original one-file page in the parent folder: same content, with its own look (forest green, antique gold and ivory), layouts and interactions.

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS v4
- Motion (animations), lucide-react (icons), canvas-confetti
- Exported as a fully static site — no server needed to host it

## Commands

Run these inside this `final` folder.

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies (first time only) |
| `npm run dev` | Start the dev server at http://localhost:3000 |
| `npm run build` | Build the static site into `out/`, for hosting at the root of a domain |
| `npm run build:xampp` | Build into `out/` for XAMPP, served at http://localhost/RGO_NEW2026/final/out/ |
| `npm run preview` | Serve a root build (`npm run build`) locally |
| `npm run lint` | Run ESLint |

The two builds differ only in the URL prefix baked into asset links. A build made for one location will load without styles in the other, so rebuild when you change where it is hosted. For any other sub-folder, copy the `build:xampp` script in `package.json` and change the path in `NEXT_PUBLIC_BASE_PATH`.

To deploy, upload the contents of `out/` to any static host.

### Deploying to the AWS instance

1. Run `npm run build` (not `build:xampp`), so links are made for the root of the domain.
2. Copy the contents of `out/` to the web root that the domain points to.
3. Any web server can serve it (nginx or Apache). Node is not needed on the server.

## Registration

The fee is collected at school. While registration is open, Register Now buttons scroll to the school payment instructions. At 12:30 PM IST on 8 December 2026 the countdown reads “Registrations Closed” and the hero button changes to the result check (see below). The navigation and mobile edge links continue to show registration information.

## Results

Students check whether they qualified for the next level by entering their registration (hall ticket) number in a pop-up. The pop-up opens from the hero button and from the button under the Levels funnel, or from a link ending in `#result`. Everything for it, including each level's qualifier list, lives in `src/results/`. Its README explains how to publish Level 2 and Grand Finale results.

### The online form (parked)

An online registration form was built and then taken out of the site. Its code is kept in `src/components/registration/` (`RegistrationPage.tsx` and `RegistrationForm.tsx`) with its settings under `register.form` in `src/content/site.ts`. It is not built into `out/` and nothing links to it.

To bring it back:

1. Create `src/app/register/page.tsx` containing:

   ```tsx
   import { RegistrationPage } from "@/components/registration/RegistrationPage";

   export default RegistrationPage;
   ```

2. In `src/lib/registerLink.ts`, change the link to `` { href: `${basePath}/register/` } ``.
3. Replace the placeholder names in `register.form.branches` with the real school branches.
4. Set `register.form.action` to the server address that saves a registration and starts the payment. Until then the form saves and sends nothing. The server receives `student_name`, `admission_number`, `school_branch`, `grade`, `parent_name`, `parent_mobile` (10 digits) and `parent_email` as an ordinary form POST, and must validate them again.
5. Rewrite the steps, FAQs and fee notes in `site.ts` for online payment.

## Editing content

All text, dates, prizes, syllabus topics and FAQs live in one file: `src/content/site.ts`. Change it there and rebuild.

Dates that drive live behaviour (the countdown, the Upcoming / Today / Completed badges, and the registration status) are in the same file:

- `calendar.events` — the days marked on the December calendar
- `journey.steps[].day` — the day of each level
- `register.fee.opens` / `closes` — the opening day and exact closing timestamp. The countdown and hero use the same closing timestamp.

The Level 1 photo gallery is listed under `gallery` in the same file, with the photos in `public/RGO_2026_Level1_Best_Photos/`. The grid shows small copies from its `thumbs/` sub-folder; after adding or replacing photos, run `npm run thumbs -- public/RGO_2026_Level1_Best_Photos` to remake them. Full-size photos load only when one is opened.

The Puzzle Lab has four puzzles in `src/components/puzzles/`. The fourth, the birthday square, is a bonus that is not on the original page; to drop it, remove its entry from the `TABS` list in `src/components/Puzzles.tsx`.

Topics ticked off in the syllabus are saved in the visitor's own browser (localStorage key `rgo-revised`); nothing is sent anywhere.

## Layout of the code

```
src/app/          layout (fonts, metadata, theme), page, global styles and colour tokens
src/content/      site.ts — all copy and dates
src/results/      result check: per-level settings and qualifier lists (see its README)
src/components/   one file per page section, plus puzzles/, registration/ and ui/ helpers
src/hooks/        shared clock, scroll-spy and browser storage
src/lib/          date helpers, theme storage, utilities
src/assets/       portrait image
```

Colours and fonts are defined as tokens at the top of `src/app/globals.css`; the light and dark themes are the two blocks of CSS variables there.
