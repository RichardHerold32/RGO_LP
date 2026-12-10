# Result check

Everything for the "Check your result" pop-up lives in this folder. A student enters the registration number from their e-hall ticket (RGO-0000) and sees whether they qualified for the next level.

```
src/results/
  index.ts                  which level's results are live (activeRound)
  types.ts                  the settings every level needs
  lookup.ts                 reads a results table and finds a number in it
  ResultChecker.tsx         the pop-up form and the result screens
  rounds/
    level-1.ts              Level 1 wording (button labels, messages, next steps)
    level-1.students.ts     Level 1 qualifiers, as a Markdown table
```

## How it works

- **Buttons.** Every result button is a plain link to `#result`: the hero button (once registration has closed) and the button on the Level 1 tier of the Levels funnel. The pop-up opens whenever the page address ends with `#result`, so `https://<site>/#result` can be shared to open the check directly. The 2,000+ registrations pop-up stays away when someone opens the page this way.
- **Numbers.** Students can type `RGO-1894`, `rgo 1894`, `RGO1894` or just `1894`. All of these become `RGO-1894`.
- **Results.**
  - **Qualified:** the number is in the table and its status starts with "Qualified". The pop-up shows the student's name, grade and branch, with the next steps.
  - **Not on the list:** any other valid number. The pop-up asks the student to check the number against their hall ticket. Only qualifiers are in the table, so a mistyped number cannot be told apart from a student who did not qualify, and the message covers both cases.
- **Loading.** The table is downloaded only when someone checks a number, not with the page.

## Adding Level 2 (and later the Grand Finale)

1. Copy `rounds/level-1.students.ts` to `rounds/level-2.students.ts`. Replace the table with the Level 2 results, pasted as Markdown.
   - Columns are found by their heading, so their order does not matter: `Reg. no.`, `Name`, `Grade`, `Branch`, `Status`.
   - Extra columns are ignored, but leave out anything the site should not publish (for example Rank or marks). Everything in the table can be read by anyone who opens the site.
2. Copy `rounds/level-1.ts` to `rounds/level-2.ts`.
   - Rename the export to `level2` and set `id: "level-2"`, `level`, `qualifiesFor`, the button labels and all messages.
   - Point `loadTable` at `./level-2.students`.
   - If the table marks qualifiers with some other wording, add an `isQualified` function, e.g. `isQualified: (status) => /finalist/i.test(status)`.
3. Put the level's PDFs in `public/` and list them under `documents` in `rounds/level-2.ts`. They appear in the hero, where the eligibility card used to be.
4. In `index.ts`, import `level2` and set `activeRound = level2`.
5. Rebuild (`npm run build` or `npm run build:xampp`).

To take the result check off the site, set `activeRound = null`. The buttons and PDF links disappear, and the hero button goes back to "Registration info".

## Privacy

The site is static (no server), so the check runs in the visitor's browser. The results table is a public file that anyone could download in full, including names and branches. Publish only what would be fine on a printed results list. If results ever need to stay private until a number is entered, the check has to move to a server.
