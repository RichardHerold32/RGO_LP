import type { ResultRound } from "../types";

export const level2: ResultRound = {
  id: "level-2",
  level: "Level 2",
  journeyStep: 1,
  qualifiesFor: "the Grand Finale",

  button: { label: "Check Level 2 Result", short: "Level 2 Result" },
  heroNote: "Level 2 results are out · Grand Finale on Tuesday, 22 December, at 1:30 pm",

  title: "Level 2 result",
  lead: "Enter the registration number printed on your e-hall ticket to see your Level 2 score and whether you have qualified for the Grand Finale.",
  fieldLabel: "Registration / hall ticket number",
  placeholder: "e.g. RGO-0123",
  hint: "You can type it with or without “RGO-”.",
  submit: "Check result",
  showScore: true,

  qualified: {
    title: "Congratulations!",
    text: "You have qualified for the Grand Finale of the Ramanujan Ganit Olympiad.",
    next: [
      { label: "Finale", value: "Ramanujan Math Quest – The Grand Quiz Challenge" },
      { label: "Date", value: "Tuesday, 22 December 2026" },
      { label: "Time", value: "1:30 pm onwards · report by 1:00 pm" },
      { label: "Venue", value: "DPS Nacharam, Hyderabad" },
    ],
    note: "Teams of 6 are formed by a lucky draw on stage. All the best!",
  },
  notQualified: {
    title: "Not qualified",
    text: "You have not qualified for the Grand Finale this time. Thank you for taking part in RGO 2026.",
    note: "",
    signoff: "Better luck next year in RGO 2027!",
  },
  notFound: {
    title: "Number not found",
    text: "This number is not on the Level 2 results list.",
    note: "Check the number on your e-hall ticket and try again. If it is correct, please contact your School Coordinator.",
  },

  loadTable: () => import("./level-2.students"),
};
