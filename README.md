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

The fee is collected at school. While registration is open, Register Now buttons scroll to the school payment instructions. After 12:30 PM IST on 8 December 2026 (registration closing) the hero shows a **Start Level 2** button linking to the exam portal (the result check button, see below, replaces it once the test is over) and a countdown to the Grand Finale. These stay on screen on every hero slide. The navigation and mobile edge links continue to show registration information.

## Results

Students check whether they qualified for the next level by entering their registration (hall ticket) number in a pop-up. The pop-up opens from the hero button and from the button under the Levels funnel, or from a link ending in `#result`. Everything for it, including each level's qualifier list, lives in `src/results/`. Level 2 results are live; its README explains how to publish the Grand Finale results.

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
- `register.fee.opens` / `closes` — the opening day and exact closing timestamp. The hero switches from registration to the Level 2 buttons at the closing timestamp.
- `level2Exam` — the Level 2 end time (IST), the exam portal `url`, and the hero's button and note text.
- `finaleCountdown` — the Grand Finale countdown in the hero. It counts to `startsAt` (the beginning of 22 December until the time is announced), then shows the “live” text until `endsAt`, then the “over” text.

The hero is a slider: slide 1 is the Olympiad title and portrait, and the photo slides come from `hero.slides` (photo, alt text and words). Photos used there are left out of the gallery so they are not shown twice. The section right below the hero (`instructions`) holds the Level 2 information for students in three cards. The first is an exam pass (`pass`, `facts`, `details`). The second has the exam-day steps and what to bring. The third holds the reference parts (paper pattern, how to answer, syllabus, key dates): side tabs on desktop, a tap-to-open list on phones and tablets. Keep `details` at five rows, because the last row spans two columns to fill the grid.

**Welcome poster (preloader).** `src/components/Preloader.tsx` covers the page while it loads, then lifts like a curtain. A gold arc circles the RGO seal and a percentage counts up; it reaches 100% when the page has really finished loading, and the poster then lifts by itself (the Escape key skips it). It stays at least `PRELOADER_MS` and at most `PRELOADER_MAX_MS`, both in `src/lib/preloader.ts`. Its words are in `preloader` in `src/content/site.ts`: change `level` and `facts` (date, occasion, venue) when the next level starts. All of it shows on any screen without scrolling: sizes are in poster units that scale with the screen, and there are three layouts (one column for phones and tablets, a larger one for desktops, two columns for a phone held sideways), see `.preloader` in `src/app/globals.css`. If you add or remove a line, adjust that layout's `--h` there. The two school crests are `public/logos/dps.png` and `public/logos/pallavi.png`; replace them with sharper files of the same names if you have them. The poster is skipped for anyone who opens a result link (`#result`), and the milestone pop-up and the hero slider wait until it has lifted.

**Grand Finale (Ramanujan Math Quest).** `src/components/MathQuest.tsx` is the section after Levels (`#finale`, "Finale" in the menu). It carries on from the welcome poster: what the three names mean (festival, olympiad, finale), the way to the finale, the six qualities the quiz looks for, and a poster-style card for the day itself. Its words are in `quest` in `src/content/site.ts`. When the reporting time and the quiz format are known, set that fact's `value` and `note` in `quest.finale.facts` and remove its `pending` line.

**Syllabus and mock papers.** The PDFs live in `public/docs/Syllabus/` and `public/docs/model_papers/` (folder names are case-sensitive on the live server). They show in the "What to prepare" section, under the topics of the grade that is selected (`GradePapers` in `src/components/Papers.tsx`); the list is `papers` in `src/content/site.ts`. To replace a paper, keep its file name; to add a grade or a kind of paper, edit `papers`. Each paper has a View and a Download button: on desktop View opens the PDF in a pop-up, on phones and tablets it opens in a new tab. Links to the papers use `#papers`.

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
