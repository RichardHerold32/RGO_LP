/**
 * All copy for the RGO 2026 landing page lives here.
 * Text is taken from the original single-file page in the project root.
 */

/** A run of text; `{ b: "…" }` marks a bold segment. */
export type Rich = (string | { b: string })[];

export const site = {
  title: "RGO 2026 · Ramanujan Ganit Olympiad",
  description:
    "The Ramanujan Ganit Olympiad is the mathematics talent hunt of Ganit Utsav 2026, open to every CBSE student of Grades 6, 7 and 8 across all schools of the DPS & Pallavi Group.",
  short: "RGO",
  year: "2026",
};

export const nav = [
  { id: "about", label: "About" },
  { id: "levels", label: "Levels" },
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
  secondaryCta: { label: "Instructions", href: "#instructions" },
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
};

export const countdown = {
  label: "Registration closes in",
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
    { file: "RGO2026_Level1_Best_01.jpg", width: 1800, height: 1350, tile: "big", alt: "Students taking the Level 1 online test in a computer lab, with the RGO 2026 title slide on the projector screen" },
    { file: "RGO2026_Level1_Best_03.jpg", width: 1800, height: 1012, alt: "Rows of students answering Level 1 questions on lab computers while a teacher supervises" },
    { file: "RGO2026_Level1_Best_04.jpg", width: 1800, height: 1354, alt: "Three students working on the Level 1 test at desktop computers" },
    { file: "RGO2026_Level1_Best_05.jpg", width: 1800, height: 810, tile: "wide", alt: "A large lab of blue workstations with students taking the Level 1 test" },
    { file: "RGO2026_Level1_Best_06.jpg", width: 1800, height: 811, tile: "wide", alt: "Students answering on-screen questions in a lab with red chairs" },
    { file: "RGO2026_Level1_Best_14.jpg", width: 1800, height: 1012, tile: "big", alt: "A teacher invigilating as students answer Level 1 questions at blue desks" },
    { file: "RGO2026_Level1_Best_07.jpg", width: 1800, height: 811, alt: "Students at a row of computers working through the Level 1 questions, rough sheets beside them" },
    { file: "RGO2026_Level1_Best_08.jpg", width: 1800, height: 811, alt: "Students taking the test in a lab with green chairs as a teacher watches over the room" },
    { file: "RGO2026_Level1_Best_10.jpg", width: 1800, height: 1350, tile: "big", alt: "A wide view of a computer lab full of students taking the Level 1 test" },
    { file: "RGO2026_Level1_Best_09.jpg", width: 1800, height: 811, tile: "wide", alt: "Students in a lab with red chairs, focused on the multiple-choice questions on screen" },
    { file: "RGO2026_Level1_Best_11.jpg", width: 1800, height: 1350, alt: "Students at green desks answering a geometry question on screen" },
    { file: "RGO2026_Level1_Best_12.jpg", width: 1800, height: 1012, alt: "Students in a lab with green chairs taking the Level 1 online test" },
    { file: "RGO2026_Level1_Best_02.jpg", width: 1800, height: 1350, tile: "wide", alt: "A computer lab during the Level 1 test, with the Ramanujan Ganit Olympiad slide projected at the front" },
    { file: "RGO2026_Level1_Best_16_Avis.jpg", width: 1800, height: 1800, tile: "big", anchor: "top", alt: "Collage from the Avis branch: students taking the Level 1 test at their lab computers" },
    { file: "RGO2026_Level1_Best_15.jpg", width: 1800, height: 1012, tile: "wide", alt: "A modern computer lab with yellow chairs during the Level 1 test" },
  ] as { file: string; width: number; height: number; tile?: "big" | "wide"; anchor?: "top"; alt: string }[],
};

/** What students need to know on the day of the Level 1 online test. */
export const instructions = {
  eyebrow: "Level 1 · Online test",
  title: "Instructions for students",
  lead: [
    "Get ready for the ",
    { b: "Ramanujan Ganit Olympiad – Level 1" },
    "! Please read these instructions carefully.",
  ] satisfies Rich,
  facts: [
    { value: "60", label: "Minutes" },
    { value: "25", label: "Questions (MCQ)" },
    { value: "100", label: "Marks" },
    { value: "0", label: "Negative marks" },
  ],
  before: {
    title: "Before the test",
    items: [
      ["Know your ", { b: "time slot" }, " in the computer lab (your class teacher will tell you)."],
      [
        "Write your ",
        { b: "Login ID and Password in your school diary" },
        " and bring the diary with you to the computer lab.",
      ],
      ["Bring a ", { b: "pen/pencil" }, ". Rough paper is for any working you need to do."],
    ] satisfies Rich[],
  },
  during: {
    title: "During the test",
    items: [
      [
        "Sit at the system given to you and ",
        { b: "log in using your Login ID and Password" },
        ". Ask the teacher if you need help with logging in.",
      ],
      ["Read every question carefully. Use the rough paper for your working."],
      ["There is ", { b: "no negative marking" }, ", so attempt ", { b: "every" }, " question."],
      [{ b: "No calculators or books" }, " are allowed in the lab."],
      [
        "Keep an eye on the timer and click ",
        { b: "Submit" },
        " before you leave. Hand over your rough sheets to the teacher.",
      ],
    ] satisfies Rich[],
  },
  next: {
    title: "What next?",
    text: [
      "The ",
      { b: "top 100 students of each grade" },
      " move to ",
      { b: "Level 2 (Monday, 14 December)" },
      ". Results will be announced on ",
      { b: "10 December" },
      ".",
    ] satisfies Rich,
    dates: [
      { label: "Results", date: "10 Dec" },
      { label: "Level 2", date: "14 Dec" },
    ],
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
      note: "Written test · Monday",
      detail: "A 90-minute pen-and-paper test. The venue is announced with the Level 1 results.",
    },
    {
      id: "finale",
      from: 22,
      to: 22,
      tag: "Grand Finale",
      date: "22 DEC",
      note: "Live quiz · Tuesday",
      detail:
        "The Ramanujan Quiz Contest at DPS Nacharam, with the prize ceremony on National Mathematics Day.",
      featured: true,
    },
  ],
  prize: { tag: "1st Prize", amount: 100000, note: "+ many more exciting prizes" },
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
    { value: 6, label: "students of each grade reach the finale" },
    { value: 18, label: "finalists in the live on-stage quiz" },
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
      title: "Written test",
      day: "2026-12-14",
      date: "Monday, 14 December",
      place: "Venue announced with results",
      points: [
        "90-minute pen-and-paper test",
        "MCQs, integer answers and problems with full working",
        "Top 6 students of each grade reach the finale",
      ],
    },
    {
      mark: "★",
      numeral: "03",
      stage: "Top 6 of each grade · 18 finalists",
      level: "Grand Finale",
      title: "Ramanujan Quiz Contest",
      day: "2026-12-22",
      date: "Tuesday, 22 December",
      place: "DPS Nacharam",
      finale: true,
      points: [
        "A live on-stage quiz for the 18 finalists",
        "Prize ceremony on National Mathematics Day",
        "Parents of finalists are warmly invited",
      ],
    },
  ],
};

export const prizes = {
  eyebrow: "Rewards",
  title: "Prizes and recognition",
  lead: "Every participant is recognised, and the best go home with prizes worth celebrating.",
  first: {
    label: "1st Prize",
    amount: 100000,
    note: "+ many more exciting prizes and rewards",
  },
  recognition: [
    { icon: "trophy", title: "Trophies & medals", text: "for all Grand Finale students" },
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
      a: "The top 100 students of each grade move to Level 2 (and every school is represented). The top 6 of each grade reach the Grand Finale.",
    },
    {
      q: "Where is Level 2 held?",
      a: "The venue will be announced with the Level 1 results. Teachers will escort qualifiers to the venue on 14 December.",
    },
    {
      q: "What are the prizes?",
      a: "The first prize is ₹1,00,000, along with many more exciting prizes and rewards — trophies and medals for finalists, a Ramanujan Scholar certificate for every Level 2 qualifier and an e-certificate for every participant.",
    },
    {
      q: "Can parents attend the Grand Finale?",
      a: "Yes. Parents of finalists are warmly invited to the Grand Finale on 22 December at DPS Nacharam.",
    },
    {
      q: "Whom do I contact with a question?",
      a: "Your School Level Coordinator or Class Teacher first. For anything else, the Event Convenor, Mr. Manikanta Chandana, 9000188076.",
    },
  ],
};

export const footer = {
  name: "Ramanujan Ganit Olympiad 2026",
  org: "Ganit Utsav 2026 · R&R Department, DPS & Pallavi Group of Schools",
  convenorLabel: "Event Convenor",
  convenor: "Mr. Manikanta Chandana",
  phoneLabel: "Phone",
  phone: "9000188076",
  coordinationLabel: "R&R Department Event Coordination",
  coordinators: [
    { name: "Mr. Santhosh", phone: "9542223383" },
    { name: "Mr. Venkatesh", phone: "9281161882" },
  ],
};
