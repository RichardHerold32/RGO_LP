import type { ResultRound, Student } from "./types";

/**
 * Turns what a student typed into the form RGO-0000, or returns null if it cannot be one.
 * Accepts "RGO-1894", "rgo 1894", "RGO1894", "1894" and "94" (padded to 0094).
 */
export function normaliseRegNo(input: string): string | null {
  const match = input.trim().toUpperCase().match(/^(?:RGO)?[\s\-–—_./]*(\d{1,4})$/);
  if (!match) return null;
  const digits = match[1].padStart(4, "0");
  if (digits === "0000") return null;
  return `RGO-${digits}`;
}

/** "Reg. no." -> "regno", "Status " -> "status". */
function headingKey(heading: string) {
  return heading.toLowerCase().replace(/[^a-z]/g, "");
}

const COLUMN_KEYS: Record<keyof Student, string[]> = {
  regNo: ["regno", "registrationno", "registrationnumber", "hallticketno", "hallticketnumber"],
  name: ["name", "studentname"],
  grade: ["grade", "class", "classgrade"],
  branch: ["branch", "school", "schoolbranch"],
  score: ["score", "marks"],
  status: ["status", "result"],
};

/** Reads a Markdown table into students, keyed by registration number. */
export function parseTable(markdown: string): Map<string, Student> {
  const lines = markdown
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.startsWith("|"));
  const cells = (line: string) => line.replace(/^\||\|$/g, "").split("|").map((cell) => cell.trim());

  const [headingLine, ...rest] = lines;
  if (!headingLine) return new Map();
  const headings = cells(headingLine).map(headingKey);
  const column = Object.fromEntries(
    Object.entries(COLUMN_KEYS).map(([field, keys]) => [field, headings.findIndex((h) => keys.includes(h))]),
  ) as Record<keyof Student, number>;

  const students = new Map<string, Student>();
  for (const line of rest) {
    // Skip the |---|---| line under the headings.
    if (/^\|[\s|:-]+\|$/.test(line)) continue;
    const row = cells(line);
    const regNo = normaliseRegNo(row[column.regNo] ?? "");
    if (!regNo || students.has(regNo)) continue;
    students.set(regNo, {
      regNo,
      name: tidyName(row[column.name] ?? ""),
      grade: row[column.grade] ?? "",
      branch: row[column.branch] ?? "",
      score: row[column.score] ?? "",
      status: row[column.status] ?? "",
    });
  }
  return students;
}

/**
 * Names arrive in mixed styles ("SHOURYA BOJJA", "Amay mareddy", "A.Sahith").
 * Words written all in capitals or all in lower case get a capital at the start of each part;
 * words that already mix cases (e.g. "ChettiReddy") are left alone.
 */
export function tidyName(name: string) {
  return name
    .replace(/\s+/g, " ")
    .trim()
    .split(" ")
    .map((word) =>
      word === word.toUpperCase() || word === word.toLowerCase()
        ? word.toLowerCase().replace(/(^|[.\-'])([a-z])/g, (_, mark: string, letter: string) => mark + letter.toUpperCase())
        : word,
    )
    .join(" ");
}

/** Any status that starts with "Qualified". */
export const defaultIsQualified = (status: string) => /^qualified/i.test(status.trim());

export type Outcome =
  | { kind: "qualified"; student: Student }
  | { kind: "not-qualified"; regNo: string; student?: Student }
  | { kind: "not-found"; regNo: string };

// Each round's table is read once, the first time someone checks a number.
const cache = new Map<string, Promise<Map<string, Student>>>();

export async function checkResult(round: ResultRound, regNo: string): Promise<Outcome> {
  let table = cache.get(round.id);
  if (!table) {
    table = round.loadTable().then((module) => parseTable(module.default));
    cache.set(round.id, table);
    table.catch(() => cache.delete(round.id));
  }
  const student = (await table).get(regNo);
  if (!student && round.notFound) return { kind: "not-found", regNo };
  const isQualified = round.isQualified ?? defaultIsQualified;
  if (student && isQualified(student.status)) return { kind: "qualified", student };
  return { kind: "not-qualified", regNo, student };
}
