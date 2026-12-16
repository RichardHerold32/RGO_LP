/** One student's row from a results table. */
export type Student = {
  /** Always in the form RGO-0000. */
  regNo: string;
  name: string;
  grade: string;
  branch: string;
  /** As it should be shown, e.g. "74 / 100". Empty when the table has none. */
  score: string;
  status: string;
};

/** A results document (PDF in `public/`) linked from the hero. */
export type ResultDocument = {
  title: string;
  /** Shorter title for narrow phones. */
  short: string;
  note: string;
  /** File name inside `public/`. */
  file: string;
  icon: "list" | "trophy";
};

/** A line in the "what happens next" list shown to qualified students. */
export type NextStep = { label: string; value: string };

/**
 * Everything the result check needs for one level: its wording, and where its results are.
 * Add one of these for each level in `rounds/`, then list it in `index.ts`.
 */
export type ResultRound = {
  /** Short id, also used in code. */
  id: string;
  /** The level whose results these are, e.g. "Level 1". */
  level: string;
  /** Its place in `journey.steps` (0 = Level 1), where the Levels funnel shows the button. */
  journeyStep: number;
  /** What the qualifiers move on to, e.g. "Level 2" or "the Grand Finale". */
  qualifiesFor: string;

  /** Label on the buttons that open the check. `short` is used on narrow phones. */
  button: { label: string; short: string };
  /** One line under the hero button. */
  heroNote: string;

  /** Results PDFs, shown in the hero in place of the eligibility card. */
  documents?: ResultDocument[];
  /** Small heading above those PDFs, e.g. "Level 1 results". */
  documentsLabel?: string;

  /** Heading and help text of the pop-up form. */
  title: string;
  lead: string;
  fieldLabel: string;
  placeholder: string;
  hint: string;
  submit: string;
  /** Show each student's score. The table then needs a `Score` column. */
  showScore?: boolean;

  /** Shown when the number is on the list with a qualifying status. */
  qualified: { title: string; text: string; next: NextStep[]; note: string };
  /** Shown when the student's status is not a qualifying one. */
  notQualified: {
    title: string;
    text: string;
    note: string;
    /** Optional closing line shown last, e.g. "Better luck in RGO 2027!" */
    signoff?: string;
  };

  /**
   * Shown when the number is not in the table at all. Set it when the table lists every student
   * who took the test. Leave it out when the table lists qualifiers only: a number that is not
   * there then counts as not qualified.
   */
  notFound?: { title: string; text: string; note: string };

  /** Statuses that count as qualified. Default: any status that starts with "Qualified". */
  isQualified?: (status: string) => boolean;
  /** Loads the results table (a Markdown table). Kept separate so it downloads only when needed. */
  loadTable: () => Promise<{ default: string }>;
};
