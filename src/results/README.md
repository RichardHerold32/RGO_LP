# Result check

Everything for the "Check your result" pop-up lives in this folder. A student enters the registration number from their e-hall ticket (RGO-0000) and sees whether they qualified for the next level.

```
src/results/
  index.ts                  which level's results are live (activeRound)
  types.ts                  the settings every level needs
  lookup.ts                 reads a results table and finds a number in it
  ResultChecker.tsx         the pop-up form and the result screens
  rounds/
    level-2.ts              Level 2 wording (button labels, messages, next steps) — live now
    level-2.students.ts     every Level 2 student with score and status, as a Markdown table
    level-1.ts              Level 1 wording (no longer live)
    level-1.students.ts     Level 1 qualifiers, as a Markdown table
```

## How it works

- **Buttons.** Every result button is a plain link to `#result`: the hero button and the button on that level's tier of the Levels funnel (`journeyStep`). The pop-up opens whenever the page address ends with `#result`, so `https://<site>/#result` can be shared to open the check directly. The 2,000+ registrations pop-up stays away when someone opens the page this way.
- **Numbers.** Students can type `RGO-1894`, `rgo 1894`, `RGO1894` or just `1894`. All of these become `RGO-1894`.
- **Results.**
  - **Qualified:** the number is in the table and its status starts with "Qualified". The pop-up shows the student's name, hall ticket number, grade, branch and score (when `showScore` is on), with the next steps.
  - **Not qualified:** the number is in the table with any other status. The same details show, with the round's `notQualified` words. An empty score shows as "Not available".
  - **Not found:** the number is not in the table. The pop-up asks the student to check it against their hall ticket. This needs `notFound` in the round, and a table that lists everyone who took the test. Level 1's table holds qualifiers only, so it leaves `notFound` out and treats such a number as not qualified.
- **Loading.** The table is downloaded only when someone checks a number, not with the page.

## Adding the next level (the Grand Finale)

1. Copy `rounds/level-2.students.ts` to `rounds/finale.students.ts`. Replace the table with the finale results, pasted as Markdown.
   - Columns are found by their heading, so their order does not matter: `Reg. no.`, `Name`, `Grade`, `Branch`, `Score`, `Status`.
   - Extra columns are ignored, but leave out anything the site should not publish (for example Rank). Everything in the table can be read by anyone who opens the site.
2. Copy `rounds/level-2.ts` to `rounds/finale.ts`.
   - Rename the export to `finale` and set `id: "finale"`, `level`, `journeyStep`, `qualifiesFor`, the button labels and all messages.
   - Point `loadTable` at `./finale.students`.
   - If the table marks qualifiers with some other wording, add an `isQualified` function, e.g. `isQualified: (status) => /finalist/i.test(status)`.
3. Put the level's PDFs in `public/` and list them under `documents` in `rounds/finale.ts`. They appear in the hero, where the eligibility card used to be.
4. In `index.ts`, import `finale` and set `activeRound = finale`.
5. Rebuild (`npm run build` or `npm run build:xampp`).

To take the result check off the site, set `activeRound = null`. The buttons and PDF links disappear, and the hero button goes back to "Registration info".

## Privacy

The site is static (no server), so the check runs in the visitor's browser. The results table is a public file that anyone could download in full, including names, branches and (for Level 2) scores. Publish only what would be fine on a printed results list. If results ever need to stay private until a number is entered, the check has to move to a server.
