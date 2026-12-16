import type { ResultRound } from "../types";

export const level1: ResultRound = {
  id: "level-1",
  level: "Level 1",
  journeyStep: 0,
  qualifiesFor: "Level 2",

  button: { label: "Check Level 1 Result", short: "Level 1 Result" },
  heroNote: "Level 1 results are out · Level 2 on 14 December",

  documentsLabel: "Level 1 results",
  documents: [
    {
      title: "Level 2 Qualifiers",
      short: "Level 2 Qualifiers",
      note: "Full list, all grades",
      file: "RGO_2026_Level2_Qualifiers.pdf",
      icon: "list",
    },
    {
      title: "Branch-level Toppers",
      short: "Branch Toppers",
      note: "Toppers of each branch",
      file: "RGO_2026_Branch_Level_Toppers.pdf",
      icon: "trophy",
    },
  ],

  title: "Level 1 result",
  lead: "Enter the registration number printed on your e-hall ticket to see whether you have qualified for Level 2.",
  fieldLabel: "Registration / hall ticket number",
  placeholder: "e.g. RGO-0123",
  hint: "You can type it with or without “RGO-”.",
  submit: "Check result",

  qualified: {
    title: "Congratulations!",
    text: "You have qualified for Level 2 of the Ramanujan Ganit Olympiad.",
    next: [
      { label: "Level 2", value: "Online examination · 90 minutes" },
      { label: "Date", value: "Monday, 14 December" },
      { label: "Venue", value: "Your teachers will share it and escort you there" },
    ],
    note: "Revise your textbook exercises and keep practising puzzles. All the best!",
  },
  notQualified: {
    title: "Not qualified",
    text: "Sorry, you have not qualified for Level 2 this time. Thank you for taking part in RGO 2026.",
    note: "Typed the wrong number? Check your e-hall ticket and try again.",
    signoff: "Better luck in RGO 2027!",
  },

  loadTable: () => import("./level-1.students"),
};
