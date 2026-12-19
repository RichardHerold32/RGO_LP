/**
 * All copy for the RGO 2026 landing page lives here.
 * Text is taken from the original single-file page in the project root.
 */

/** A run of text; `{ b: "…" }` marks a bold segment and `{ link: "…", href: "#id" }` a link. */
export type Rich = (string | { b: string } | { link: string; href: string })[];

export const site = {
  title: "RGO 2026 · Ramanujan Ganit Olympiad",
  description:
    "The Ramanujan Ganit Olympiad is the mathematics talent hunt of Ganit Utsav 2026, open to every CBSE student of Grades 6, 7 and 8 across all schools of the DPS & Pallavi Group.",
  short: "RGO",
  year: "2026",
};

export const nav = [
  { id: "about", label: "About" },
  { id: "gallery", label: "Gallery" },
  { id: "levels", label: "Levels" },
  { id: "finale", label: "Finale" },
  { id: "prizes", label: "Prizes" },
  { id: "puzzles", label: "Puzzles" },
  { id: "syllabus", label: "Syllabus" },
  { id: "register", label: "Register" },
  { id: "faq", label: "FAQs" },
] as const;

export const hero = {
  org: "DPS & Pallavi Group of Schools",
  title: "Ramanujan",
  subtitle: ["Ganit Olympiad", "RGO 2026"],
  tag: "A Mathematics Talent Hunt for all DPS & Pallavi Group of Schools",
  partOfPrefix: "Part of",
  partOf: "Ganit Utsav 2026 – A Tribute to Ramanujan",
  eligibility: { label: "Eligibility", value: "Grades 6 · 7 · 8", board: "CBSE" },
  ctaNote: "Register by 8 December 2026 · ₹100/- per student, payable at school",
  portrait: {
    alt: "Sketch portrait of Srinivasa Ramanujan",
    name: "Srinivasa Ramanujan",
    caption: "1887 – 1920 · National Mathematics Day, 22 December",
    identity: "1729 = 1³ + 12³ = 9³ + 10³",
  },
  formulas: [
    "1729 = 1³ + 12³ = 9³ + 10³",
    "∑ 1/n² = π²/6",
    "√(1+2√(1+3√(1+…))) = 3",
    "π",
    "∞",
  ],
  /**
   * Photo slides that follow the main hero slide. The buttons, the Level 2 countdown and the
   * results PDFs stay on screen on every slide. `photo` is a file in `gallery.folder`; these
   * photos are kept out of the gallery grid so they are not shown twice.
   */
  slides: [
    {
      photo: "RGO2026_Level1_Best_14.jpg",
      alt: "A teacher invigilating as students answer Level 1 questions at blue desks",
      lead: "Students across our schools took the 60-minute online test in their own computer labs.",
      link: { label: "See the gallery", href: "#gallery" },
    },
    {
      photo: "RGO2026_Level1_Best_01.jpg",
      alt: "Students taking the Level 1 online test in a computer lab, with the RGO 2026 title slide on the projector screen",
      eyebrow: "Level 2 results are out",
      title: "See your result",
      lead: "Enter your hall ticket number to see your Level 2 score. The finale is on Tuesday, 22 December, at 1:30 pm.",
    },
  ] as {
    photo: string;
    alt: string;
    /** Small line above the title, and the title. Both may be left out. */
    eyebrow?: string;
    title?: string;
    lead: string;
    link?: { label: string; href: string };
  }[],
};

/** The Level 2 online test: the hero's Start Level 2 button, shown until the test ends. Times are IST. */
export const level2Exam = {
  endsAt: "2026-12-14T12:00:00+05:30",
  url: "https://rrganitutsav.in",
  button: "Start Level 2",
  buttonLabel: "Start the Ramanujan Ganit Olympiad Level 2 online test",
  note: "Report to your school computer lab by 10:15 am · log in with your Level 1 registration number",
};

/**
 * The Level 3 (Grand Finale) countdown in the hero: to 1:30 pm on the day, then the "live" text
 * for the rest of that day, then the "over" text. Times are IST.
 */
export const finaleCountdown = {
  startsAt: "2026-12-22T13:30:00+05:30",
  endsAt: "2026-12-23T00:00:00+05:30",
  when: "Level 3 · 22 Dec · 1:30 pm",
  label: "Grand Finale starts in",
  live: "The Grand Finale is on today. Watch it live on the Pallavi media channels.",
  over: "The Grand Finale has ended. Thank you for taking part!",
};

/** The pop-up that celebrates the registration milestone. Shown on every page load. */
export const milestone = {
  ribbon: "Congratulations!",
  lead: "RGO 2026 has crossed",
  count: 2000,
  unit: "Registrations",
  note: "A proud milestone for DPS and Pallavi Group.",
  dismiss: "Continue",
};

/**
 * Photos from the Level 1 test. Files live in `public/<folder>/`; the grid uses the small
 * copies in `public/<folder>/thumbs/` (make them with `npm run thumbs -- public/<folder>`).
 * `tile` sets the photo's size in the grid: "big" is 2×2 cells, "wide" is 2×1, the rest 1×1.
 * `anchor: "top"` keeps the top of a photo in view when the tile crops it.
 * The order below fills the grid without gaps; keep the pattern when adding photos.
 */
export const gallery = {
  eyebrow: "Level 1 · 9 December 2026",
  title: "Level 1, in pictures",
  lead: "Students across the DPS & Pallavi Group of Schools took the Level 1 online test in their own school computer labs on Wednesday, 9 December.",
  folder: "RGO_2026_Level1_Best_Photos",
  photos: [
    { file: "RGO2026_Level1_Best_10.jpg", width: 1800, height: 1350, tile: "big", alt: "A wide view of a computer lab full of students taking the Level 1 test" },
    { file: "RGO2026_Level1_Best_03.jpg", width: 1800, height: 1012, alt: "Rows of students answering Level 1 questions on lab computers while a teacher supervises" },
    { file: "RGO2026_Level1_Best_04.jpg", width: 1800, height: 1354, alt: "Three students working on the Level 1 test at desktop computers" },
    { file: "RGO2026_Level1_Best_05.jpg", width: 1800, height: 810, tile: "wide", alt: "A large lab of blue workstations with students taking the Level 1 test" },
    { file: "RGO2026_Level1_Best_06.jpg", width: 1800, height: 811, tile: "wide", alt: "Students answering on-screen questions in a lab with red chairs" },
    { file: "RGO2026_Level1_Best_07.jpg", width: 1800, height: 811, alt: "Students at a row of computers working through the Level 1 questions, rough sheets beside them" },
    { file: "RGO2026_Level1_Best_08.jpg", width: 1800, height: 811, alt: "Students taking the test in a lab with green chairs as a teacher watches over the room" },
    { file: "RGO2026_Level1_Best_16_Avis.jpg", width: 1800, height: 1800, tile: "big", anchor: "top", alt: "Collage from the Avis branch: students taking the Level 1 test at their lab computers" },
    { file: "RGO2026_Level1_Best_09.jpg", width: 1800, height: 811, tile: "wide", alt: "Students in a lab with red chairs, focused on the multiple-choice questions on screen" },
    { file: "RGO2026_Level1_Best_02.jpg", width: 1800, height: 1350, tile: "wide", alt: "A computer lab during the Level 1 test, with the Ramanujan Ganit Olympiad slide projected at the front" },
    { file: "RGO2026_Level1_Best_11.jpg", width: 1800, height: 1350, alt: "Students at green desks answering a geometry question on screen" },
    { file: "RGO2026_Level1_Best_12.jpg", width: 1800, height: 1012, alt: "Students in a lab with green chairs taking the Level 1 online test" },
    { file: "RGO2026_Level1_Best_15.jpg", width: 1800, height: 1012, tile: "wide", alt: "A modern computer lab with yellow chairs during the Level 1 test" },
  ] as { file: string; width: number; height: number; tile?: "big" | "wide"; anchor?: "top"; alt: string }[],
};

/**
 * The welcome poster shown while the page loads (src/components/Preloader.tsx).
 * It always shows the level that is on now; change `level` and `facts` when the next one starts.
 */
export const preloader = {
  logos: {
    left: { file: "logos/dps.png", alt: "Delhi Public School" },
    right: { file: "logos/pallavi.png", alt: "Pallavi Group of Schools" },
  },
  festival: "Ganit Utsav 2026",
  olympiad: "Ramanujan Ganit Olympiad (RGO) 2026",
  level: "Level 03 · Finale",
  title: ["Ramanujan", "Math Quest"],
  year: "2026",
  strap: "The Grand Quiz Challenge",
  tagline: "Think Fast. Think Deep. Think Mathematical.",
  caption: "Where Mathematical Minds Meet the Ultimate Challenge!",
  facts: [
    { icon: "calendar", label: "Date", value: "Tuesday, 22 December 2026" },
    { icon: "star", label: "Occasion", value: "National Mathematics Day" },
    { icon: "pin", label: "Venue", value: "DPS Nacharam" },
  ] satisfies { icon: "calendar" | "star" | "pin"; label: string; value: string }[],
  identity: { lead: "1729 = 1³ + 12³ = ", gold: "9³ + 10³" },
  identityNote: [
    "The taxicab number – the smallest number that is the sum of two cubes in two different ways. A tribute to ",
    { b: "Srinivasa Ramanujan (1887–1920)" },
    ".",
  ] satisfies Rich,
  watermark: "1729",
  loading: "Loading",
  ready: "Ready",
};

/**
 * Level 2 syllabus and mock papers, one set for each grade, shown with that grade's topics
 * in the "What to prepare" section. The files live in `public/docs/` (folder names are
 * case-sensitive on the live server).
 */
export const papers = {
  eyebrow: "Level 2 papers",
  title: "Syllabus and mock paper",
  lead: "View a paper here, or download it to print and practise.",
  view: "View",
  download: "Download",
  openInNewTab: "Open in new tab",
  kinds: {
    syllabus: { label: "Syllabus and pattern", note: "Topics and question types" },
    mock: { label: "Model / mock paper", note: "Practice paper in the Level 2 format" },
  },
  grades: [6, 7, 8].map((grade) => ({
    grade,
    docs: [
      { kind: "syllabus" as const, file: `docs/Syllabus/RGO_2026_Level2_Syllabus_and_Pattern_Grade${grade}.pdf` },
      { kind: "mock" as const, file: `docs/model_papers/RGO_2026_Level2_Model_Mock_Paper_Grade${grade}.pdf` },
    ],
  })),
};

/**
 * Level 2 – Information for Students (the section right below the hero).
 * The cards at the top are always open; `tabs` holds the reference material.
 */
export const instructions = {
  eyebrow: "Level 2 · Monday, 14 December 2026",
  title: "Level 2 – Information for students",
  lead: [
    "Congratulations on qualifying for Level 2 of ",
    { b: "Ganit Utsav 2026 – A Tribute to Ramanujan" },
    "! Level 2 is an online test of ",
    { b: "25 questions in 90 minutes" },
    ", held on ",
    { b: "Monday, 14 December 2026" },
    " in your school computer lab. Please read this note carefully. A ",
    { b: "mock paper" },
    " for each grade is ready under ",
    { link: "What to prepare", href: "#papers" },
    " for your reference before the exam.",
  ] satisfies Rich,
  /** The "exam pass" card: when, the three times that matter, and the paper in numbers. */
  pass: {
    label: "Your Level 2 exam",
    day: "14",
    weekday: "Monday",
    month: "December 2026",
    venue: "Your own school – computer lab",
    timeline: [
      { time: "10:15 am", what: "Report to the computer lab and log in" },
      { time: "10:30 am", what: "Test link opens sharp – start when told" },
      { time: "12:00 noon", what: "Test link expires – paper submits itself" },
    ],
  },
  facts: [
    { value: "90", label: "Minutes", note: "10:30 am – 12:00 noon" },
    { value: "25", label: "Questions", note: "9 question types" },
    { value: "100", label: "Marks", note: "4 marks a question" },
    { value: "+4/−1", label: "Marking", note: "0 for a question not answered" },
  ],
  /** Laid out 2 or 3 to a row; the last one spans two columns, so keep five rows. */
  details: {
    title: "Good to know",
    rows: [
      {
        icon: "users",
        label: "Who writes",
        value: ["Students who qualified for Level 2 in Grades 6, 7 and 8 (each grade ranked separately)"],
      },
      { icon: "monitor", label: "Mode", value: ["Online, in your own school’s computer lab"] },
      {
        icon: "file",
        label: "Mock paper",
        value: [
          "A mock paper for each grade is ready – ",
          { link: "view or download it", href: "#papers" },
          " under “What to prepare”",
        ],
      },
      {
        icon: "key",
        label: "Login details",
        value: [
          { b: "Registration number" },
          " – same as Level 1 · ",
          { b: "Password" },
          " – new for Level 2 (shared through your school)",
        ],
      },
      {
        icon: "trophy",
        label: "Next stage",
        value: [
          "The top 8 students of each grade go to the ",
          { b: "Grand Finale quiz" },
          " on Tuesday, 22 December 2026 (National Mathematics Day) at DPS Nacharam",
        ],
      },
    ] satisfies { icon: "users" | "monitor" | "key" | "file" | "trophy"; label: string; value: Rich }[],
  },
  bring: {
    title: "What to bring",
    items: [
      [
        "Your ",
        { b: "school diary" },
        " with your registration number (same as Level 1) and your new Level 2 password written in it",
      ],
      ["Your ", { b: "school ID card" }],
      [
        { b: "Rough sheets" },
        " will be given to you for your working. Hand them over to the school observer at the end of the exam.",
      ],
    ] satisfies Rich[],
  },
  examDay: {
    title: "Exam-day instructions",
    items: [
      [
        "Report to your school computer lab by ",
        { b: "10:15 am on Monday, 14 December" },
        ", with your school diary (password written in it) and school ID card.",
      ],
      [
        { b: "Log in by 10:15 am" },
        " with your registration number (same as Level 1) and your new Level 2 password. Keep your password private.",
      ],
      [
        "The test link opens at ",
        { b: "10:30 am sharp" },
        " and expires at ",
        { b: "12:00 noon" },
        ". Click “Start test in full screen” only when the invigilator tells you to.",
      ],
      [
        { b: "Do not leave the test window or exit full screen." },
        " After two warnings, the next one submits your paper automatically.",
      ],
      [
        "Click ",
        { b: "“Submit test”" },
        " when you finish. When the time is up, the paper is submitted automatically.",
      ],
      ["Write your working on the rough sheets and hand them over to the school observer before you leave."],
      ["If you forget your password, tell your ", { b: "School Coordinator" }, " at once."],
    ] satisfies Rich[],
  },
  tabs: {
    label: "More about the Level 2 paper",
    title: "Know the paper",
    pattern: {
      tab: "Paper pattern",
      blurb: "25 questions across 9 types",
      columns: ["Question type", "No.", "Topics"],
      rows: [
        { type: "Multiple choice (one correct answer)", count: 8, topics: "Whole grade syllabus" },
        { type: "Multiple correct answers", count: 2, topics: "Whole grade syllabus" },
        { type: "Assertion and reason", count: 2, topics: "Geometry, Algebra" },
        { type: "Statement type", count: 2, topics: "Number system, Mensuration" },
        { type: "Matrix match", count: 2, topics: "Whole grade syllabus" },
        { type: "Integer type (answer is a whole number)", count: 2, topics: "Whole grade syllabus" },
        {
          type: "PISA type (real-life situations)",
          count: 4,
          topics: "Number system, Algebra, Geometry, Data handling, Mensuration",
        },
        { type: "Diagram based", count: 1, topics: "Geometry or Data handling" },
        {
          type: "Ramanujan puzzles",
          count: 2,
          topics: "Number patterns, the number 1729, magic squares, sequences",
        },
      ],
      total: { label: "Total", count: 25, topics: "100 marks" },
      note: [
        { b: "A fair paper for everyone: " },
        "there are two papers of the same difficulty (Set A and Set B), and students sitting next to each other get different sets. Every student also sees the questions and options in their own jumbled order.",
      ] satisfies Rich,
    },
    answering: {
      tab: "How to answer",
      blurb: "Click, tick, type or match",
      intro:
        "A short line above each question tells you how to answer it. Every answer is saved as soon as you give it, and you can change it until you submit the paper.",
      columns: ["Question type", "How to answer on screen", "Counted correct when"],
      rows: [
        {
          type: "One correct answer",
          detail: "Also assertion–reason, statement type, PISA and diagram based",
          how: "Click one option",
          correct: "The chosen option is correct",
        },
        {
          type: "Multiple correct answers",
          how: "Tick every correct option",
          correct: "Exactly the correct options are ticked – no more, no fewer",
        },
        { type: "Integer type", how: "Type a whole number in the box", correct: "The number is correct" },
        {
          type: "Matrix match",
          how: "Choose a Column II item for each row from its dropdown",
          correct: "Every row is matched correctly",
        },
      ] as { type: string; detail?: string; how: string; correct: string }[],
      tip: [
        { b: "Smart tip: " },
        "a wrong answer costs 1 mark, and a question left blank costs nothing. Answer when you are reasonably sure, and use ",
        { b: "“Mark for review”" },
        " to come back to a question.",
      ] satisfies Rich,
    },
    syllabus: {
      tab: "Syllabus",
      blurb: "Grade 6, 7 and 8 topics",
      intro: [
        "The ",
        { b: "CBSE / NCERT Mathematics syllabus (Ganita Prakash)" },
        " for your grade – topics taught up to November 2026 – plus logical reasoning and Ramanujan-inspired puzzles. Questions may also come from the previous grade’s syllabus. ",
        { b: "The syllabus is the same as for Level 1." },
      ] satisfies Rich,
      grades: ["Grade 6", "Grade 7", "Grade 8"],
      rows: [
        {
          area: "Number system",
          topics: [
            "Large numbers, place value, estimation, number patterns",
            "Integers and operations, large numbers, number patterns",
            "Rational numbers, number play, divisibility tests",
          ],
        },
        {
          area: "Factors and multiples",
          topics: [
            "Primes, factors, multiples, HCF, LCM, divisibility rules",
            "HCF and LCM problems, prime factorisation",
            "Squares and square roots, cubes and cube roots",
          ],
        },
        {
          area: "Fractions, decimals, ratio",
          topics: [
            "Fractions, decimals, introduction to ratio and proportion",
            "Fractions, decimals, ratio and proportion, percentages",
            "Percentages, profit and loss, discount, simple and compound interest, direct and inverse proportion",
          ],
        },
        {
          area: "Algebra",
          topics: [
            "Patterns, introduction to variables",
            "Algebraic expressions, simple linear equations",
            "Linear equations in one variable, identities, factorisation, exponents and powers",
          ],
        },
        {
          area: "Geometry",
          topics: [
            "Lines, angles, basic shapes, symmetry, constructions",
            "Lines and angles, triangles and their properties, congruence, symmetry",
            "Quadrilaterals, polygons, angle properties, visualising solid shapes",
          ],
        },
        {
          area: "Mensuration",
          topics: [
            "Perimeter and area of rectangles and squares",
            "Perimeter and area of triangles, parallelograms and circles",
            "Area of polygons; surface area and volume of cubes, cuboids and cylinders",
          ],
        },
        {
          area: "Data handling",
          topics: [
            "Collecting and reading data, pictographs, bar graphs",
            "Mean, median, mode, bar graphs, introduction to chance",
            "Histograms, pie charts, simple probability, reading graphs",
          ],
        },
        {
          area: "Reasoning and Ramanujan puzzles",
          topics: [
            "Series, analogies, coding, puzzles; the taxicab number 1729, magic squares, number patterns and sequences, partitions of small numbers",
            "Same, with logical deduction",
            "Same, with logical deduction",
          ],
        },
      ],
    },
    dates: {
      tab: "Key dates",
      blurb: "Mock paper to Grand Finale",
      items: [
        { when: "Before the exam", what: "Mock paper shared for your reference (on this page, under “What to prepare”)" },
        {
          when: "Monday, 14 December 2026",
          what: "Level 2 online test in your school computer lab, 10:30 am – 12:00 noon (report and log in by 10:15 am)",
          highlight: true,
        },
        { when: "Wednesday, 16 December 2026", what: "Level 2 results – the 24 Grand Finale qualifiers are listed in the Levels section" },
        { when: "Tuesday, 22 December 2026", what: "Grand Finale quiz at DPS Nacharam, 1:30 pm (report by 1:00 pm) – National Mathematics Day" },
      ] as { when: string; what: string; highlight?: boolean }[],
      closing: "All the best!",
    },
  },
};

export const calendar = {
  eyebrow: "Key dates",
  title: "Mark your calendar",
  monthLabel: "December 2026",
  /** December 2026 starts on a Tuesday. Weeks are shown Monday first, so one blank leads. */
  leadingBlanks: 1,
  days: 31,
  weekdays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  events: [
    {
      id: "registration",
      from: 2,
      to: 8,
      tag: "Registration",
      date: "2 – 8 DEC",
      note: "Registrations extended till 8 December 2026",
      detail:
        "Tell your School Level Coordinator or Class Teacher that you want to take part and pay the ₹100/- participation fee at school.",
    },
    {
      id: "hall-ticket",
      from: 8,
      to: 8,
      tag: "Registration deadline & e-hall ticket",
      date: "8 DEC",
      note: "Collect your ticket from school",
      detail: "Collect your e-hall ticket from school and bring it to the Level 1 test.",
    },
    {
      id: "level-1",
      from: 9,
      to: 9,
      tag: "Level 1",
      date: "9 DEC",
      note: "Online test · Wednesday",
      detail:
        "In your school's computer lab. 60 minutes, 25 multiple-choice questions, no negative marking.",
    },
    {
      id: "level-2",
      from: 14,
      to: 14,
      tag: "Level 2",
      date: "14 DEC",
      note: "Online examination · Monday",
      detail: "A 90-minute online examination in your school's computer lab. 25 questions, 100 marks.",
    },
    {
      id: "finale",
      from: 22,
      to: 22,
      tag: "Grand Finale",
      date: "22 DEC",
      note: "1:30 pm · DPS Nacharam",
      detail: "Grand Finale · 1:30 pm · DPS Nacharam · live on the Pallavi media channels.",
      featured: true,
    },
  ],
  prize: { tag: "1st Prize", amount: 100000, note: "2nd Prize ₹50,000 · mementos for all finalists" },
};

export const about = {
  eyebrow: "About the Olympiad",
  title: "A celebration of curious minds",
  lead: "The Ramanujan Ganit Olympiad is the mathematics talent hunt of Ganit Utsav 2026, open to every CBSE student of Grades 6, 7 and 8 across all schools of the DPS & Pallavi Group. It honours Srinivasa Ramanujan, whose birthday, 22 December, India celebrates as National Mathematics Day — the day of our Grand Finale.",
  quote: "An equation for me has no meaning unless it expresses a thought of God.",
  cite: "Srinivasa Ramanujan (widely attributed)",
  stats: [
    { value: 25, label: "multiple-choice questions in Level 1" },
    { value: 100, label: "students of each grade qualify for Level 2" },
    { value: 8, label: "students of each grade reach the finale" },
    { value: 24, label: "finalists in the live Grand Finale quiz" },
  ],
  why: [
    {
      icon: "scale",
      title: "Fair for every grade",
      text: "Grades 6, 7 and 8 are ranked separately.",
    },
    {
      icon: "school",
      title: "Every school represented",
      text: "If no student of a school is in a grade's top 100, that school's best student in the grade also moves to Level 2.",
    },
    {
      icon: "book",
      title: "No coaching needed",
      text: "Questions come from the CBSE/NCERT textbook, with puzzles and reasoning.",
    },
    {
      icon: "shield",
      title: "No negative marking at Level 1",
      text: "Attempt every question with confidence.",
    },
  ],
} as const;

export const journey = {
  eyebrow: "Three levels",
  title: "Your journey to the Grand Finale",
  lead: "Three steps, one goal: to discover the mathematician in you.",
  steps: [
    {
      mark: "L1",
      numeral: "01",
      stage: "Every participant",
      level: "Level 1",
      title: "Online test",
      day: "2026-12-09",
      date: "Wednesday, 9 December",
      place: "In your school's computer lab",
      points: [
        "60 minutes · 25 multiple-choice questions",
        "100 marks · no negative marking",
        "Top 100 students of each grade qualify",
      ],
    },
    {
      mark: "L2",
      numeral: "02",
      stage: "Top 100 of each grade",
      level: "Level 2",
      title: "Online Examination",
      day: "2026-12-14",
      date: "Monday, 14 December",
      place: "In your school's computer lab",
      points: [
        "90-minute online examination · 25 questions",
        "100 marks · +4 for a correct answer, −1 for a wrong one",
        "Top 8 students of each grade reach the finale",
      ],
    },
    {
      mark: "★",
      numeral: "03",
      stage: "Top 8 of each grade · 24 finalists",
      level: "Grand Finale",
      title: "Ramanujan Math Quest",
      day: "2026-12-22",
      date: "Tuesday, 22 December",
      place: "DPS Nacharam",
      finale: true,
      points: [
        "A live quiz for the 24 finalists, in 4 teams of 6",
        "Prize ceremony on National Mathematics Day",
        "Parents of finalists are warmly invited",
      ],
    },
  ],
};

/**
 * The Grand Finale (Level 3): Ramanujan Math Quest. This section carries on from the welcome
 * poster in `preloader` above. When the reporting time and the quiz format are known, give
 * that fact its `value` and `note` and remove `pending` from it.
 */
export const quest = {
  eyebrow: "About the Math Quest",
  title: "The culminating stage of RGO 2026",
  lead: [
    { b: "Ramanujan Math Quest 2026 – The Grand Quiz Challenge" },
    " is ",
    { b: "Level 03" },
    ", the grand finale of the ",
    { b: "Ramanujan Ganit Olympiad (RGO) 2026" },
    ", conducted under ",
    { b: "Ganit Utsav 2026 – A Tribute to Ramanujan" },
    " for the DPS & Pallavi Group of Schools. Students who progress through Level 01 and Level 02 of RGO meet here for the ultimate test of mathematical thinking.",
  ] satisfies Rich,
  /** From the widest name to the narrowest: each one is held inside the one before. */
  names: [
    {
      label: "The Festival",
      title: "Ganit Utsav 2026",
      text: "A celebration of mathematics across the DPS & Pallavi Group of Schools, in tribute to Srinivasa Ramanujan.",
    },
    {
      label: "The Olympiad",
      title: "Ramanujan Ganit Olympiad",
      text: "The flagship competition of Ganit Utsav for Grades 6, 7 and 8, held in three levels.",
    },
    {
      label: "The Finale",
      title: "Ramanujan Math Quest",
      text: "Level 03 of RGO 2026 – the Grand Quiz Challenge, held on National Mathematics Day.",
    },
  ],
  pathway: {
    eyebrow: "The RGO 2026 pathway",
    title: "The journey to the Grand Finale",
    levelLabel: "Level",
    steps: [
      { numeral: "01", title: "Online Examination", text: "The first step of RGO 2026" },
      { numeral: "02", title: "Online Examination", text: "For students who qualify at Level 01" },
      {
        numeral: "03",
        badge: "Grand Finale",
        title: "Ramanujan Math Quest",
        text: "The Grand Quiz Challenge",
      },
    ] as { numeral: string; title: string; text: string; badge?: string }[],
    note: "Students reach the Grand Quiz stage through the RGO qualification journey.",
  },
  inside: {
    eyebrow: "The Grand Quiz experience",
    title: "Inside the Math Quest",
    lead: "The Grand Quiz Challenge celebrates the qualities that make a true mathematician.",
    qualities: [
      {
        icon: "reasoning",
        title: "Mathematical Reasoning",
        text: "Explaining why, not just what – every step backed by sound logic.",
      },
      {
        icon: "logic",
        title: "Logical Thinking",
        text: "Connecting ideas, spotting patterns and drawing clear conclusions.",
      },
      {
        icon: "agility",
        title: "Mental Agility",
        text: "Thinking on your feet and adapting quickly to new challenges.",
      },
      {
        icon: "solving",
        title: "Problem-Solving Skills",
        text: "Breaking big problems into smaller steps and finding the way through.",
      },
      {
        icon: "speed",
        title: "Speed and Accuracy",
        text: "Working fast without losing precision – the mark of a champion.",
      },
      {
        icon: "creativity",
        title: "Mathematical Creativity",
        text: "Seeing numbers in new ways – just as Ramanujan did.",
      },
    ] as {
      icon: "reasoning" | "logic" | "agility" | "solving" | "speed" | "creativity";
      title: string;
      text: string;
    }[],
  },
  /** The finale day: the card at the top of the section. */
  finale: {
    eyebrow: "Level 03 · Grand Finale",
    title: "Ramanujan Math Quest 2026",
    sub: "The Grand Quiz Challenge",
    facts: [
      { icon: "calendar", label: "Date", value: "Tuesday, 22 December 2026", note: "National Mathematics Day" },
      { icon: "pin", label: "Venue", value: "DPS Nacharam", note: "Hyderabad" },
      { icon: "clock", label: "Time", value: "1:30 pm onwards", note: "Reporting by 1:00 pm" },
      {
        icon: "users",
        label: "Finalists",
        value: "24 in all",
        note: "The top 8 students from each of Grades 6, 7 and 8",
        link: { label: "See the finalists", href: "#finalists" },
      },
    ] as {
      icon: "calendar" | "pin" | "clock" | "users";
      label: string;
      value: string;
      note: string;
      link?: { label: string; href: string };
    }[],
    live: { label: "Live telecast", text: "Streamed live on the Pallavi media channels." },
    parents: "Parents of finalists are warmly invited.",
    watermark: "03",
  },
  /** How the quiz is played. Team names are not published: teams are shown by colour only. */
  format: {
    eyebrow: "Format",
    title: "Four teams, four rounds",
    text: "The finalists form 4 teams of 6 by a lucky draw on stage. Each team mixes grades and schools, with not more than 2 students from one school. Teams compete across four quiz rounds:",
    rules: [
      { value: "4", label: "teams" },
      { value: "6", label: "finalists in each team" },
      { value: "2", label: "at most from one school" },
    ],
    roundLabel: "Round",
    rounds: [
      {
        icon: "mathematicians",
        title: "Scientio Fabio",
        text: "Famous mathematicians, especially Indian mathematicians, and their contributions",
      },
      { icon: "clock", title: "Beat the Clock", text: "Quick answers, speed and accuracy" },
      { icon: "clues", title: "Decode It!", text: "Crack the audio and visual clues" },
      {
        icon: "champions",
        title: "Champions’ Challenge",
        text: "The ultimate test of mathematical knowledge, logic and teamwork",
      },
    ] as { icon: "mathematicians" | "clock" | "clues" | "champions"; title: string; text: string }[],
  },
  /** Only the 1st and 2nd prizes are published; the 3rd and 4th amounts are not final. */
  prizes: {
    label: "Prizes",
    items: [
      { label: "1st Prize", value: "₹1,00,000" },
      { label: "2nd Prize", value: "₹50,000" },
      { label: "All finalists", value: "Certificates and mementos" },
    ],
    terms: "* Terms and conditions apply",
  },
};

/**
 * The Grand Finale qualifiers, listed under the Levels funnel. The names come from the Level 2
 * results (`src/results/rounds/level-2.students.ts`); only name, grade and branch are shown.
 */
export const finalists = {
  eyebrow: "Level 2 result",
  title: "The 24 finalists",
  lead: "The top 8 students of each grade, listed in alphabetical order. They meet at the Grand Finale on Tuesday, 22 December 2026.",
  gradeLabel: "Grade",
  countLabel: "finalists",
  /** The hero button that jumps to the list, shown next to the result check once Level 2 is over. */
  button: { label: "See the 24 Finalists", short: "Finalists", href: "#finalists" },
};

export const prizes = {
  eyebrow: "Rewards",
  title: "Prizes and recognition",
  lead: "Every participant is recognised, and the best go home with prizes worth celebrating.",
  first: {
    label: "1st Prize",
    amount: 100000,
  },
  second: { label: "2nd Prize", amount: 50000 },
  note: "Certificates and mementos for all finalists",
  recognition: [
    { icon: "gift", title: "Mementos", text: "for all Grand Finale students" },
    {
      icon: "award",
      title: "Ramanujan Scholar",
      text: "certificate for every Level 2 qualifier",
    },
    { icon: "scroll", title: "E-certificate", text: "for every student who takes Level 1" },
    {
      icon: "shield",
      title: "School honours",
      text: "for the best-performing and best-participating schools",
    },
  ],
} as const;

export const puzzles = {
  eyebrow: "Puzzle lab",
  title: "Warm up like Ramanujan",
  lead: "Try these three puzzles. Check your answer when you're ready.",
  bonusNote: "Solved all three? There is a bonus square from Ramanujan himself.",
  sequence: {
    title: "What comes next?",
    blurb: "Build the next shape, one dot at a time.",
    terms: [1, 3, 6, 10, 15],
    answer: 21,
    inputLabel: "Your answer",
    hint: "Show the gaps",
    right: "Correct! Add 2, 3, 4, 5, then 6 → 21.",
    wrong: "Not yet — look at how much is added each time.",
  },
  magic: {
    title: "The magic square",
    blurb: "Place the three missing numbers.",
    text: "Every row, column and diagonal must add up to 15.",
    how: "Tap a number, then tap an empty square.",
    right: "Perfect! 2 7 6 / 9 5 1 / 4 3 8 — every line makes 15.",
    wrong: "Not yet — every row, column and diagonal must total 15.",
  },
  taxi: {
    title: "The taxi number",
    blurb: "Find two pairs of cubes that make 1729.",
    text: "1729 is a sum of two cubes in two different ways. Can you find both pairs?",
    show: "1729 = a³ + b³",
    how: "Tap two cubes to add them.",
    reveal: "Reveal the answer",
    answer: "1729 = 1³ + 12³ = 9³ + 10³ — the smallest such number!",
    samePair: "That's one way — now find a different pair.",
    wrong: "Not yet — each pair of cubes must add up to 1729.",
  },
  birthday: {
    title: "The birthday square",
    blurb: "Bonus: a square built from a date.",
    text: "A famous magic square attributed to Ramanujan has his birth date, 22 December 1887, across its top row. Rows, columns and diagonals all add up to 139 — and so do many other groups of four.",
    how: "Tap any four numbers. Find five different groups that make 139.",
    hintLabel: "Give me a hint",
    hint: "Try a full row, a column, a diagonal, the four corners or the four in the centre.",
    right: "Brilliant! You found five groups that make 139. Explore the patterns below.",
    repeat: "You already found that group — try another four.",
    explore: "Explore the patterns",
  },
};

export const syllabus = {
  eyebrow: "Syllabus",
  title: "What to prepare",
  lead: "CBSE/NCERT Mathematics of your grade, topics taught up to November 2026; a few topics from the previous grade may also appear.",
  grades: [
    {
      grade: 6,
      topics: [
        "Large numbers and place value",
        "Primes, factors, HCF and LCM",
        "Fractions and decimals",
        "Introduction to ratio",
        "Number patterns and algebra",
        "Lines, angles, shapes and symmetry",
        "Perimeter and area",
        "Pictographs and bar graphs",
      ],
    },
    {
      grade: 7,
      topics: [
        "Integers",
        "Fractions and decimals",
        "Ratio, proportion and percentages",
        "Algebraic expressions",
        "Simple equations",
        "Lines, angles and triangles",
        "Congruence and symmetry",
        "Area of triangles, parallelograms and circles",
        "Mean, median and mode",
      ],
    },
    {
      grade: 8,
      topics: [
        "Rational numbers",
        "Squares, cubes and their roots",
        "Linear equations in one variable",
        "Algebraic identities and factorisation",
        "Exponents and powers",
        "Direct and inverse proportion",
        "Percentages, discount and interest",
        "Quadrilaterals and solid shapes",
        "Surface area and volume",
        "Data handling and probability",
      ],
    },
  ],
  allGradesLabel: "All grades:",
  allGrades:
    "logical reasoning (series, analogies, coding, puzzles) and a Ramanujan corner — the number 1729, magic squares, number patterns and simple series.",
};

export const register = {
  eyebrow: "Registration",
  title: "How to register",
  portal: {
    label: "Register Now",
    closed: "Registrations Closed",
    detailsLabel: "Registration info",
  },
  /**
   * The online registration form. NOT IN USE: the fee is collected at school, so the form is
   * kept in the code (src/components/registration/) but is not part of the site. See the README.
   */
  form: {
    /**
     * Address of the server script that saves the registration and starts the payment.
     * The form posts its fields there. While this is empty nothing is sent anywhere.
     */
    action: "",
    eyebrow: "Online registration",
    title: "Register for RGO 2026",
    lead: "Enter the student and parent details, then continue to pay the participation fee online.",
    required: "All fields are required.",
    /** `name` is the field name the server receives. */
    fields: {
      studentName: { name: "student_name", label: "Student Name", placeholder: "Full name of the student" },
      parentName: { name: "parent_name", label: "Parent Name", placeholder: "Full name of the parent" },
      admissionNumber: {
        name: "admission_number",
        label: "Admission Number",
        placeholder: "As on the school ID card",
      },
      branch: { name: "school_branch", label: "School Branch", placeholder: "Select your school" },
      grade: { name: "grade", label: "Class/Grade", placeholder: "" },
      mobile: { name: "parent_mobile", label: "Parent Mobile Number", placeholder: "10-digit number" },
      email: { name: "parent_email", label: "Parent Email ID", placeholder: "name@example.com" },
    },
    /** PLACEHOLDER LIST: replace with the real branch names, one per line. */
    branches: ["DPS Nacharam", "Branch name 2 (to be added)", "Branch name 3 (to be added)"],
    grades: [6, 7, 8],
    studentGroup: "Student",
    parentGroup: "Parent",
    submit: "Continue to payment",
    after: "After successful payment, download the receipt and share it with your School Coordinator.",
    back: "Back to the main site",
    reviewTitle: "Check your details",
    edit: "Edit details",
    notConnectedTitle: "Online payment is not connected yet",
    notConnected:
      "Your details have not been sent or saved. Once the payment gateway is connected, this step will take you to pay the fee and download your receipt.",
    closedText:
      "The registration window for RGO 2026 is over. For any question, please contact your School Coordinator.",
    notOpenText: "Registration opens on 2 December.",
  },
  steps: [
    [
      "Tell your ",
      { b: "School Level Coordinator" },
      " or ",
      { b: "Class Teacher" },
      " that you want to take part.",
    ],
    [
      "Pay the participation fee of ",
      { b: "₹100/-" },
      " to your School Level Coordinator or Class Teacher by ",
      { b: "8 December 2026" },
      ".",
    ],
    [
      "Collect your e-hall ticket from school on ",
      { b: "8 December" },
      " and take Level 1 on ",
      { b: "9 December" },
      ".",
    ],
  ] satisfies Rich[],
  statement:
    "Registration and payment are done at your school. There is no online payment: the participation fee is paid directly to your School Level Coordinator or Class Teacher.",
  payToLabel: "Pay the fee to",
  payTo: ["School Level Coordinator", "Class Teacher"],
  fee: {
    label: "Participation fee",
    amount: "₹100/-",
    note: "per student · payable at your school",
    window: "2–8 December 2026",
    opens: "2026-12-02",
    closes: "2026-12-08T12:30:00+05:30",
  },
};

export const registrationClosesAt = Date.parse(register.fee.closes);

/**
 * The prize money terms, shown in a pop-up. It opens from the line at the bottom of the Prizes
 * section, and from any FAQ answer that contains `faqLink` word for word.
 */
export const prizeTerms = {
  link: "* Terms and Conditions apply",
  faqLink: "Prize Money: Terms and Conditions",
  eyebrow: "Prize money",
  title: "Terms and Conditions",
  items: [
    "The first prize of ₹1,00,000 is the total prize amount. It is not given in full to each winner.",
    "The amount will be shared among the winning students. Each winner will receive only their share.",
    "Only students who qualified through Level 2 and take part in the Grand Finale in person are eligible.",
    "Each winner's share will be given through the school, in coordination with the parents. Any applicable tax will be as per Government of India rules.",
    "A share cannot be transferred to another person.",
    "Malpractice, impersonation or breaking the quiz rules will lead to disqualification and loss of the prize.",
    "The decision of the judges and the R&R Department is final.",
  ],
  close: "Close",
};

export const faq = {
  eyebrow: "FAQs",
  title: "Frequently asked questions",
  lead: "Quick answers for students and parents.",
  items: [
    {
      q: "Who can take part?",
      a: "CBSE students of Grades 6, 7 and 8 from all schools of the DPS & Pallavi Group of Schools. Each grade is ranked separately.",
    },
    {
      q: "How and where do I register?",
      a: "Register at your school from 2 to 8 December 2026. Tell your School Level Coordinator or Class Teacher that you want to take part and pay the ₹100/- fee to them.",
    },
    {
      q: "How do I pay the registration fee?",
      a: "At school, directly to your School Level Coordinator or Class Teacher. The fee is ₹100/- per student. There is no online payment.",
    },
    {
      q: "What happens after I pay?",
      a: "Collect your e-hall ticket from school on 8 December and bring it to the Level 1 test on 9 December.",
    },
    {
      q: "Is the fee refundable?",
      a: "No, the ₹100/- participation fee is non-refundable.",
    },
    {
      q: "Do I need coaching?",
      a: "No. Questions follow your CBSE/NCERT textbook, with puzzles and reasoning. Revising textbook exercises and solving puzzles is the best preparation.",
    },
    {
      q: "Where is the Level 1 test?",
      a: "Online, in your own school's computer lab on Wednesday, 9 December, in a time slot your school will tell you. Bring your e-hall ticket.",
    },
    {
      q: "Is there negative marking?",
      a: "No, there is no negative marking in Level 1.",
    },
    {
      q: "Who goes to Level 2 and the Grand Finale?",
      a: "The top 100 students of each grade move to Level 2 (and every school is represented). The top 8 of each grade (24 finalists in all) reach the Grand Finale.",
    },
    {
      q: "Where is Level 2 held?",
      a: "The venue will be announced with the Level 1 results. Teachers will escort qualifiers to the venue on 14 December.",
    },
    {
      q: "What are the prizes?",
      a: "The first prize is ₹1,00,000 and the second prize is ₹50,000. Every finalist receives a certificate and a memento, every Level 2 qualifier a Ramanujan Scholar certificate, and every participant an e-certificate. Terms and conditions apply.",
    },
    {
      q: "Will one student receive the full ₹1,00,000?",
      a: "No. ₹1,00,000 is the total first prize amount. It is shared equally among the members of the winning team and paid through the schools. Please read the Prize Money: Terms and Conditions.",
    },
    {
      q: "Can parents attend the Grand Finale?",
      a: "Yes. Parents of finalists are warmly invited to the Grand Finale at DPS Nacharam on 22 December, from 1:30 pm. It is also streamed live on the Pallavi media channels.",
    },
    {
      q: "Whom do I contact with a question?",
      a: "Your School Level Coordinator or Class Teacher first. For anything else, please contact the R&R Department.",
    },
  ],
};

export const footer = {
  name: "Ramanujan Ganit Olympiad 2026",
  org: "Ganit Utsav 2026 · R&R Department, DPS & Pallavi Group of Schools",
  /** No personal names or phone numbers anywhere on the site: questions go to the R&R Department. */
  contact: {
    label: "Contact",
    name: "R&R Department",
    note: "For any question, please speak to your School Level Coordinator or Class Teacher first.",
  },
};
