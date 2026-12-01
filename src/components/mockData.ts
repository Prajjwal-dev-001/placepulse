export type TabId =
  | "home"
  | "vault"
  | "checklist"
  | "ama"
  | "share"
  | "profile";

export type PersonaRole = "student" | "senior";

export type VerificationStatus = "VERIFIED" | "PARTIAL" | "UNVERIFIED";

export interface Persona {
  id: PersonaRole;
  name: string;
  initials: string;
  roleLabel: string;
  yearAndBranch: string;
  cgpa: number;
  cgpaDisplay: string;
  hostelOrStatus: string;
  lpuId: string;
  badgeText: string;
  drivesCleared?: number;
  placedAt?: string;
}

export interface DriveRound {
  id: string;
  title: string;
  duration: string;
  difficulty: string;
  summary: string;
  topics: string[];
  formatDetails: string;
}

export interface RumourItem {
  id: string;
  claim: string;
  status: "DEBUNKED" | "PENDING" | "CONFIRMED";
  reality: string;
  reportedBy?: string;
  checkedDate: string;
}

export interface CompanyDrive {
  id: string;
  name: string;
  shortName: string;
  role: string;
  branchEligibility: string[];
  upcomingDate: string;
  roundSummary: string;
  slotsOrRounds: string;
  statedMinCgpa: number;
  actualMinCgpa: number;
  actualMedianCgpa: number;
  actualMaxCgpa: number;
  status: VerificationStatus;
  verifiedBy: string;
  updatedAt: string;
  showOnHome: boolean;
  rounds: DriveRound[];
  rumours: RumourItem[];
}

export interface VerifiedInsight {
  id: string;
  companyId: string;
  companyName: string;
  roundTag: string;
  quote: string;
  verifierName: string;
  verifierMeta: string;
  verificationLabel: string;
  verifiedDate: string;
  status: VerificationStatus;
  flaggedCount: number;
  associatedRumour?: string;
}

export interface ChecklistTask {
  id: string;
  title: string;
  detail: string;
  completed: boolean;
  isToday?: boolean;
  estimatedTime: string;
}

export interface ChecklistPhase {
  id: string;
  title: string;
  daysLabel: string;
  subtitle: string;
  tasks: ChecklistTask[];
}

export interface CompanyChecklist {
  companyId: string;
  companyName: string;
  activeDay: number;
  totalDays: number;
  phases: ChecklistPhase[];
}

export interface SeniorProfile {
  id: string;
  name: string;
  initials: string;
  companyAndBatch: string;
  branch: string;
  drivesCleared: number;
  topTopic: string;
}

export type AMATopic =
  | "OA & Coding"
  | "SQL & DBMS"
  | "Technical Round"
  | "HR & CGPA";

export interface AMAQuestion {
  id: string;
  companyId: string;
  companyName: string;
  topic: AMATopic;
  question: string;
  askedBy: string;
  isAnonymous: boolean;
  askedAt: string;
  helpfulCount: number;
  upvotedByMe?: boolean;
  answer?: {
    text: string;
    seniorName: string;
    seniorMeta: string;
    answeredAt: string;
  };
}

export const PERSONAS: Record<PersonaRole, Persona> = {
  student: {
    id: "student",
    name: "Ananya Verma",
    initials: "AV",
    roleLabel: "Student View",
    yearAndBranch: "3rd Year B.Tech CSE",
    cgpa: 7.6,
    cgpaDisplay: "7.6 / 10",
    hostelOrStatus: "Hostel BH-6",
    lpuId: "12510842",
    badgeText: "LPU ID Verified Student",
  },
  senior: {
    id: "senior",
    name: "Rohan Deshmukh",
    initials: "RD",
    roleLabel: "Placed Senior View",
    yearAndBranch: "4th Year B.Tech CSE '25",
    cgpa: 8.1,
    cgpaDisplay: "8.1 / 10",
    hostelOrStatus: "Placed at Product Company",
    lpuId: "12109418",
    badgeText: "Verified LPU '25 Alumni",
    drivesCleared: 3,
    placedAt: "Product Company",
  },
};

export const VERIFIED_SENIORS: SeniorProfile[] = [
  {
    id: "sen-aman",
    name: "Aman S.",
    initials: "AS",
    companyAndBatch: "TCS Digital '25",
    branch: "B.Tech CSE",
    drivesCleared: 2,
    topTopic: "OA & SQL",
  },
  {
    id: "sen-sneha",
    name: "Sneha R.",
    initials: "SR",
    companyAndBatch: "Capgemini '25",
    branch: "B.Tech CSE",
    drivesCleared: 3,
    topTopic: "HR & Résumé",
  },
  {
    id: "sen-kabir",
    name: "Kabir M.",
    initials: "KM",
    companyAndBatch: "Cognizant '25",
    branch: "B.Tech CSE",
    drivesCleared: 2,
    topTopic: "Pseudo-code",
  },
  {
    id: "sen-rohan",
    name: "Rohan Deshmukh",
    initials: "RD",
    companyAndBatch: "Product '25",
    branch: "B.Tech CSE",
    drivesCleared: 3,
    topTopic: "Technical & DSA",
  },
];

export const INITIAL_DRIVES: CompanyDrive[] = [
  {
    id: "tcs-digital",
    name: "TCS Digital",
    shortName: "TCS",
    role: "B.Tech CSE — OA + Tech + HR",
    branchEligibility: ["CSE", "IT", "ECE"],
    upcomingDate: "OA • Mar 04",
    roundSummary: "OA + Tech + HR",
    slotsOrRounds: "2 slots • 12 shortlisted",
    statedMinCgpa: 6.5,
    actualMinCgpa: 6.8,
    actualMedianCgpa: 7.4,
    actualMaxCgpa: 9.1,
    status: "VERIFIED",
    verifiedBy: "Verified by T&P & 4 Placed Seniors",
    updatedAt: "12 Mar 2026",
    showOnHome: true,
    rounds: [
      {
        id: "tcs-r1",
        title: "Round 1 — Online Assessment (OA)",
        duration: "60 mins",
        difficulty: "Easy–Medium",
        summary:
          "2 Coding Questions (Arrays, Two-Pointers, Strings) + 1 SQL Query (Joins & Window Functions).",
        topics: ["Arrays", "Two-Pointers", "Strings", "SQL Joins", "Window Functions"],
        formatDetails:
          "Platform uses standard input/output; partial test cases count toward shortlisting.",
      },
      {
        id: "tcs-r2",
        title: "Round 2 — Technical Interview",
        duration: "45 mins",
        difficulty: "Medium",
        summary:
          "Deep dive into Arrays/Hashing, DBMS Normalization & SQL queries, OOPs concepts, and 1 core project from résumé.",
        topics: ["Arrays & Hashing", "DBMS Normalization", "SQL Queries", "OOPs", "Résumé Project"],
        formatDetails:
          "Panel asks you to explain architecture decisions and write 1–2 live SQL or logic snippets.",
      },
      {
        id: "tcs-r3",
        title: "Round 3 — HR Interview",
        duration: "20 mins",
        difficulty: "Conversational",
        summary:
          "Résumé-driven questions, teamwork scenarios, relocation willingness. No puzzle/case-study rounds.",
        topics: ["Teamwork Scenarios", "Project Ownership", "Relocation Flexibility", "Strengths & Growth"],
        formatDetails:
          "Focused on clarity of communication and consistency with what is written on your résumé.",
      },
    ],
    rumours: [
      {
        id: "rum-tcs-1",
        claim: "Cut-off was 8.5 CGPA — don't bother applying",
        status: "DEBUNKED",
        reality:
          "Students from 6.8 CGPA were shortlisted in LPU's last drive; median shortlisted CGPA was 7.4.",
        reportedBy: "CSE Batch WhatsApp Group",
        checkedDate: "12 Mar 2026",
      },
      {
        id: "rum-tcs-2",
        claim: "Only Dynamic Programming & Graphs asked in OA",
        status: "DEBUNKED",
        reality:
          "Both coding questions were Array/String manipulation (LeetCode Easy–Medium level).",
        reportedBy: "Hostel Rumour Thread",
        checkedDate: "11 Mar 2026",
      },
    ],
  },
  {
    id: "capgemini",
    name: "Capgemini",
    shortName: "CAP",
    role: "B.Tech CSE/IT — Software Engineer Analyst",
    branchEligibility: ["CSE", "IT", "ECE"],
    upcomingDate: "Aptitude → Tech • Mar 11",
    roundSummary: "Aptitude → Pseudo-code → Tech",
    slotsOrRounds: "3 rounds",
    statedMinCgpa: 6.0,
    actualMinCgpa: 6.5,
    actualMedianCgpa: 7.2,
    actualMaxCgpa: 8.9,
    status: "VERIFIED",
    verifiedBy: "Verified by T&P & 3 Placed Seniors",
    updatedAt: "08 Mar 2026",
    showOnHome: true,
    rounds: [
      {
        id: "cap-r1",
        title: "Round 1 — Pseudo-Code & Technical MCQ",
        duration: "45 mins",
        difficulty: "Easy–Medium",
        summary:
          "25–30 MCQs covering C/C++ pseudo-code tracing, bitwise operators, nested loops, and basic data structures.",
        topics: ["Bitwise Operators", "Loop Tracing", "Recursion Output", "Basic Trees/Stacks"],
        formatDetails: "Sectional cut-off applies; accuracy matters more than rushing.",
      },
      {
        id: "cap-r2",
        title: "Round 2 — Gamified Cognitive & Communication",
        duration: "35 mins",
        difficulty: "Easy",
        summary:
          "Pattern recognition grids, logical sequencing, and spoken/written English comprehension check.",
        topics: ["Pattern Grids", "Deductive Logic", "Listening & Grammar"],
        formatDetails: "Stay calm and keep steady pacing; no negative marking reported.",
      },
      {
        id: "cap-r3",
        title: "Round 3 — Technical + HR Interview",
        duration: "30 mins",
        difficulty: "Easy–Medium",
        summary:
          "Core OOPs, SQL queries (GROUP BY / HAVING), internship or mini-project walkthrough, and relocation readiness.",
        topics: ["OOPs Pillars", "SQL Group By", "Final Year / Mini Project", "Relocation"],
        formatDetails: "Single combined panel at LPU Block 32 / online slot.",
      },
    ],
    rumours: [
      {
        id: "rum-cap-1",
        claim: "No one without AWS certification gets shortlisted after Round 2",
        status: "DEBUNKED",
        reality:
          "Cloud certs are a nice bonus, not mandatory. Over 70% of LPU selects had zero paid certifications.",
        reportedBy: "Telegram Prep Channel",
        checkedDate: "08 Mar 2026",
      },
    ],
  },
  {
    id: "cognizant-genc-next",
    name: "Cognizant GenC Next",
    shortName: "CTS",
    role: "B.Tech CSE — GenC Next Developer",
    branchEligibility: ["CSE", "IT"],
    upcomingDate: "OA + Tech + HR • Mar 18",
    roundSummary: "OA + Tech + HR",
    slotsOrRounds: "2 rounds",
    statedMinCgpa: 6.5,
    actualMinCgpa: 7.0,
    actualMedianCgpa: 7.6,
    actualMaxCgpa: 9.3,
    status: "VERIFIED",
    verifiedBy: "Verified by T&P & 3 Placed Seniors",
    updatedAt: "06 Mar 2026",
    showOnHome: true,
    rounds: [
      {
        id: "cts-r1",
        title: "Round 1 — Coding & SQL Assessment",
        duration: "90 mins",
        difficulty: "Medium",
        summary:
          "2 Java/Python/C++ coding tasks (Strings, HashMaps) + 2 SQL query tasks + Web/Cloud fundamentals MCQs.",
        topics: ["HashMaps", "String Parsing", "SQL Subqueries", "REST & HTTP Basics"],
        formatDetails: "Proctored online slot; Java or Python preferred for clean collection utilities.",
      },
      {
        id: "cts-r2",
        title: "Round 2 — Technical + HR Deep Dive",
        duration: "45 mins",
        difficulty: "Medium",
        summary:
          "Live coding modification on shared editor, DBMS transactions, and Git/API workflow questions from résumé projects.",
        topics: ["Live Coding", "ACID & Indexing", "REST APIs", "Behavioral Fit"],
        formatDetails: "Interviewers ask how you debugged a real issue in your project.",
      },
    ],
    rumours: [
      {
        id: "rum-cts-1",
        claim: "GenC Next automatically rejects students with a gap year",
        status: "DEBUNKED",
        reality:
          "Up to 1 academic gap year between 12th and B.Tech was permitted in LPU's official T&P circular.",
        reportedBy: "Section Rumour",
        checkedDate: "06 Mar 2026",
      },
    ],
  },
  {
    id: "accenture-ase",
    name: "Accenture ASE",
    shortName: "ACN",
    role: "B.Tech All Branches — Associate Software Engineer",
    branchEligibility: ["CSE", "IT", "ECE", "ME"],
    upcomingDate: "Cognitive + Coding • Mar 24",
    roundSummary: "Cognitive + Coding + Interview",
    slotsOrRounds: "3 rounds",
    statedMinCgpa: 6.5,
    actualMinCgpa: 6.5,
    actualMedianCgpa: 7.3,
    actualMaxCgpa: 8.8,
    status: "PARTIAL",
    verifiedBy: "Pending final T&P sign-off (2 Senior logs)",
    updatedAt: "04 Mar 2026",
    showOnHome: true,
    rounds: [
      {
        id: "acn-r1",
        title: "Round 1 — Cognitive & Technical Assessment",
        duration: "90 mins",
        difficulty: "Easy–Medium",
        summary:
          "90 MCQs across English ability, critical reasoning, abstract reasoning, MS Office, and pseudo-code.",
        topics: ["Critical Reasoning", "Pseudo-code", "Networking Basics", "Cloud Concepts"],
        formatDetails: "Elimination round; clearing this immediately unlocks the Coding slot.",
      },
      {
        id: "acn-r2",
        title: "Round 2 — Coding Round",
        duration: "45 mins",
        difficulty: "Easy–Medium",
        summary:
          "2 coding problems focusing on mathematical logic, arrays, and string frequency counting.",
        topics: ["Number Logic", "Arrays", "Frequency Maps"],
        formatDetails: "Passing at least 1 full + 1 partial test suite was enough in the prior drive.",
      },
      {
        id: "acn-r3",
        title: "Round 3 — Communication & Combined Interview",
        duration: "25 mins",
        difficulty: "Easy",
        summary:
          "Primarily project discussion, teamwork conflict resolution, and communication clarity.",
        topics: ["Project Role", "Conflict Resolution", "Adaptability"],
        formatDetails: "Very few DSA questions; focus is on articulation and ownership.",
      },
    ],
    rumours: [
      {
        id: "rum-acn-1",
        claim: "Coding round score doesn't matter at all for Accenture",
        status: "PENDING",
        reality:
          "Awaiting T&P confirmation — seniors note solving at least 1 full coding problem strongly improves interview conversion.",
        reportedBy: "Batch Chat",
        checkedDate: "04 Mar 2026",
      },
    ],
  },
  {
    id: "infosys-sp",
    name: "Infosys SP",
    shortName: "INF",
    role: "B.Tech CSE — Specialist Programmer",
    branchEligibility: ["CSE", "IT"],
    upcomingDate: "Coding OA • Apr 02",
    roundSummary: "3-Problem OA + Deep Tech",
    slotsOrRounds: "2 rounds",
    statedMinCgpa: 6.5,
    actualMinCgpa: 7.2,
    actualMedianCgpa: 7.9,
    actualMaxCgpa: 9.5,
    status: "VERIFIED",
    verifiedBy: "Verified by T&P & 2 Placed Seniors",
    updatedAt: "02 Mar 2026",
    showOnHome: false,
    rounds: [
      {
        id: "inf-r1",
        title: "Round 1 — Specialist Coding Assessment",
        duration: "180 mins",
        difficulty: "Medium–Hard",
        summary:
          "3 DSA coding problems: 1 Greedy/Arrays (Easy-Med), 1 Trees/Graphs (Medium), 1 DP/Bitmask (Medium-Hard).",
        topics: ["Greedy", "BFS/DFS", "Trees", "Dynamic Programming"],
        formatDetails:
          "Solving 2 complete problems consistently qualified LPU students for the SP interview.",
      },
      {
        id: "inf-r2",
        title: "Round 2 — Specialist Technical + HR Interview",
        duration: "50 mins",
        difficulty: "Medium–Hard",
        summary:
          "Approach walkthrough of your OA code, time-complexity optimization, OS/DBMS fundamentals, and system design basics.",
        topics: ["OA Code Walkthrough", "OS Concurrency", "DBMS Indexing", "Project Scalability"],
        formatDetails: "Expect follow-up constraints on the exact code you wrote in Round 1.",
      },
    ],
    rumours: [
      {
        id: "rum-inf-1",
        claim: "You must solve all 3 OA questions 100% to get SP interview",
        status: "DEBUNKED",
        reality:
          "2 full solutions (or 1.5+ with clean complexity) shortlisted multiple CSE '25 students at LPU.",
        reportedBy: "Placement Discord",
        checkedDate: "02 Mar 2026",
      },
    ],
  },
];

export const INITIAL_INSIGHTS: VerifiedInsight[] = [
  {
    id: "ins-1",
    companyId: "tcs-digital",
    companyName: "TCS Digital",
    roundTag: "Round 1 • OA",
    quote:
      "OA had 2 coding Qs, both array & string-based (LeetCode Easy–Medium).",
    verifierName: "Aman S.",
    verifierMeta: "CSE '25",
    verificationLabel: "T&P Checked",
    verifiedDate: "12 Mar 2026",
    status: "VERIFIED",
    flaggedCount: 0,
    associatedRumour: "WhatsApp rumour claimed only DP & Graphs were asked.",
  },
  {
    id: "ins-2",
    companyId: "tcs-digital",
    companyName: "TCS Digital",
    roundTag: "Round 3 • HR",
    quote:
      "HR round was completely résumé-driven, no guesstimates or case studies.",
    verifierName: "Sneha R.",
    verifierMeta: "CSE '25",
    verificationLabel: "T&P Checked",
    verifiedDate: "10 Mar 2026",
    status: "VERIFIED",
    flaggedCount: 0,
    associatedRumour: "Students were worried about consulting-style guesstimates.",
  },
  {
    id: "ins-3",
    companyId: "capgemini",
    companyName: "Capgemini",
    roundTag: "Round 1 • Pseudo-code",
    quote:
      "Capgemini pseudo-code section focuses heavily on bitwise operators and loops.",
    verifierName: "Kabir M.",
    verifierMeta: "CSE '25",
    verificationLabel: "T&P Checked",
    verifiedDate: "08 Mar 2026",
    status: "VERIFIED",
    flaggedCount: 0,
    associatedRumour: "Some prep sheets claimed heavy Graph theory in Round 1.",
  },
];

export const INITIAL_CHECKLISTS: CompanyChecklist[] = [
  {
    companyId: "tcs-digital",
    companyName: "TCS Digital",
    activeDay: 6,
    totalDays: 14,
    phases: [
      {
        id: "tcs-p1",
        title: "Phase 1: Foundation",
        daysLabel: "Days 1–5",
        subtitle: "Core DSA patterns, SQL foundations & DBMS revision",
        tasks: [
          {
            id: "tcs-t1",
            title: "Arrays & Two-Pointer problem set",
            detail: "Solve 8 LeetCode Easy–Medium array & sliding-window problems.",
            completed: true,
            estimatedTime: "90 mins",
          },
          {
            id: "tcs-t2",
            title: "SQL Basics & Multi-Table Joins",
            detail: "Practice INNER, LEFT JOIN, and GROUP BY aggregation queries.",
            completed: true,
            estimatedTime: "60 mins",
          },
          {
            id: "tcs-t3",
            title: "DBMS ACID & Normalization revision",
            detail: "Review 1NF–BCNF normal forms and transaction isolation levels.",
            completed: true,
            estimatedTime: "45 mins",
          },
          {
            id: "tcs-t4",
            title: "String manipulation & frequency maps",
            detail: "Practice anagrams, palindromes, and substring hashing.",
            completed: true,
            estimatedTime: "60 mins",
          },
          {
            id: "tcs-t5",
            title: "OOPs core concepts & memory basics",
            detail: "Polymorphism, abstraction, interfaces, and runtime binding notes.",
            completed: true,
            estimatedTime: "40 mins",
          },
        ],
      },
      {
        id: "tcs-p2",
        title: "Phase 2: Practice & Depth",
        daysLabel: "Days 6–10",
        subtitle: "Focused OA timing, advanced SQL & project articulation",
        tasks: [
          {
            id: "tcs-t6",
            title: "Master SQL Window Functions (RANK, ROW_NUMBER)",
            detail: "Solve 5 top-N per group & running total SQL problems.",
            completed: false,
            isToday: true,
            estimatedTime: "50 mins",
          },
          {
            id: "tcs-t7",
            title: "Attempt 1 timed 60-min Mock OA",
            detail: "2 array/string questions + 1 SQL query under exam timer.",
            completed: false,
            isToday: true,
            estimatedTime: "60 mins",
          },
          {
            id: "tcs-t8",
            title: "Prepare 2-minute architecture pitch for top résumé project",
            detail: "Cover problem, tech stack, database schema, and 1 challenge solved.",
            completed: false,
            isToday: true,
            estimatedTime: "30 mins",
          },
        ],
      },
      {
        id: "tcs-p3",
        title: "Phase 3: Interview Readiness",
        daysLabel: "Days 11–14",
        subtitle: "Mock interviews, STAR stories & calm final review",
        tasks: [
          {
            id: "tcs-t9",
            title: "Draft STAR stories for HR behavioral questions",
            detail: "Prepare 3 crisp examples: teamwork, deadline pressure, conflict.",
            completed: false,
            estimatedTime: "40 mins",
          },
          {
            id: "tcs-t10",
            title: "Peer mock technical interview",
            detail: "35-min dry run with a hostel/batch peer covering résumé + DBMS.",
            completed: false,
            estimatedTime: "45 mins",
          },
          {
            id: "tcs-t11",
            title: "Final résumé keyword & cold-start revision",
            detail: "Verify every bullet point on your 1-page résumé can be explained in 60s.",
            completed: false,
            estimatedTime: "30 mins",
          },
        ],
      },
    ],
  },
  {
    companyId: "capgemini",
    companyName: "Capgemini",
    activeDay: 3,
    totalDays: 14,
    phases: [
      {
        id: "cap-p1",
        title: "Phase 1: Foundation",
        daysLabel: "Days 1–5",
        subtitle: "Pseudo-code tracing, bitwise logic & C/Java output",
        tasks: [
          {
            id: "cap-t1",
            title: "Bitwise operators & shift tracing set",
            detail: "Practice 20 AND, OR, XOR, left/right shift output questions.",
            completed: true,
            estimatedTime: "45 mins",
          },
          {
            id: "cap-t2",
            title: "Nested loops & recursion trace drills",
            detail: "Dry-run 15 tricky for/while & recursive return questions.",
            completed: true,
            estimatedTime: "50 mins",
          },
          {
            id: "cap-t3",
            title: "OOPs & basic Data Structures MCQs",
            detail: "Stack/Queue operations, time complexity, inheritance rules.",
            completed: false,
            isToday: true,
            estimatedTime: "40 mins",
          },
        ],
      },
      {
        id: "cap-p2",
        title: "Phase 2: Practice & Depth",
        daysLabel: "Days 6–10",
        subtitle: "Cognitive puzzles, communication & SQL fundamentals",
        tasks: [
          {
            id: "cap-t4",
            title: "Timed 45-min Pseudo-code Mock Test",
            detail: "Focus on accuracy under 1.5 min/question pacing.",
            completed: false,
            isToday: true,
            estimatedTime: "45 mins",
          },
          {
            id: "cap-t5",
            title: "Gamified cognitive pattern practice",
            detail: "Complete 2 sets of grid symmetry and deductive sequence tasks.",
            completed: false,
            isToday: true,
            estimatedTime: "30 mins",
          },
          {
            id: "cap-t6",
            title: "SQL GROUP BY, HAVING & Joins sheet",
            detail: "Write 8 queries cleanly without syntax errors.",
            completed: false,
            estimatedTime: "45 mins",
          },
        ],
      },
      {
        id: "cap-p3",
        title: "Phase 3: Interview Readiness",
        daysLabel: "Days 11–14",
        subtitle: "Combined Tech + HR clarity",
        tasks: [
          {
            id: "cap-t7",
            title: "Mini-project 90-second explanation",
            detail: "Explain your role, database, and testing flow clearly.",
            completed: false,
            estimatedTime: "30 mins",
          },
          {
            id: "cap-t8",
            title: "HR readiness & relocation checklist",
            detail: "Prepare calm answers for shifts, location, and team collaboration.",
            completed: false,
            estimatedTime: "25 mins",
          },
        ],
      },
    ],
  },
  {
    companyId: "cognizant-genc-next",
    companyName: "Cognizant GenC Next",
    activeDay: 2,
    totalDays: 14,
    phases: [
      {
        id: "cts-p1",
        title: "Phase 1: Foundation",
        daysLabel: "Days 1–5",
        subtitle: "HashMaps, String parsing & SQL subqueries",
        tasks: [
          {
            id: "cts-t1",
            title: "HashMap & Frequency counting problems",
            detail: "Practice 8 problems on grouping, duplicates, and two-sum variants.",
            completed: true,
            estimatedTime: "75 mins",
          },
          {
            id: "cts-t2",
            title: "SQL Subqueries & Joins practice",
            detail: "Solve correlated subquery and self-join exercises.",
            completed: false,
            isToday: true,
            estimatedTime: "50 mins",
          },
        ],
      },
      {
        id: "cts-p2",
        title: "Phase 2: Practice & Depth",
        daysLabel: "Days 6–10",
        subtitle: "Web/REST fundamentals & timed coding",
        tasks: [
          {
            id: "cts-t3",
            title: "HTTP methods, REST status codes & JSON parsing",
            detail: "Review GET/POST/PUT/DELETE and API error handling basics.",
            completed: false,
            isToday: true,
            estimatedTime: "35 mins",
          },
          {
            id: "cts-t4",
            title: "Full 90-min GenC Next Mock OA",
            detail: "2 coding + 2 SQL queries + Web MCQs in one sitting.",
            completed: false,
            isToday: true,
            estimatedTime: "90 mins",
          },
        ],
      },
      {
        id: "cts-p3",
        title: "Phase 3: Interview Readiness",
        daysLabel: "Days 11–14",
        subtitle: "Live debugging & project deep dive",
        tasks: [
          {
            id: "cts-t5",
            title: "Git workflow & debugging story prep",
            detail: "Document 1 real bug you fixed in your project and how you traced it.",
            completed: false,
            estimatedTime: "30 mins",
          },
          {
            id: "cts-t6",
            title: "Live coding dry run on shared editor",
            detail: "Practice explaining logic aloud while typing without autocomplete.",
            completed: false,
            estimatedTime: "45 mins",
          },
        ],
      },
    ],
  },
  {
    companyId: "infosys-sp",
    companyName: "Infosys SP",
    activeDay: 1,
    totalDays: 14,
    phases: [
      {
        id: "inf-p1",
        title: "Phase 1: Foundation",
        daysLabel: "Days 1–5",
        subtitle: "Greedy, Trees & Graph traversals",
        tasks: [
          {
            id: "inf-t1",
            title: "Greedy & Sorting interval problems",
            detail: "Master 6 medium greedy problems (activity selection, merge intervals).",
            completed: false,
            isToday: true,
            estimatedTime: "90 mins",
          },
          {
            id: "inf-t2",
            title: "BFS / DFS on Grids & Graphs",
            detail: "Implement shortest path & connected components cleanly.",
            completed: false,
            isToday: true,
            estimatedTime: "80 mins",
          },
        ],
      },
      {
        id: "inf-p2",
        title: "Phase 2: Practice & Depth",
        daysLabel: "Days 6–10",
        subtitle: "Dynamic Programming & complexity trade-offs",
        tasks: [
          {
            id: "inf-t3",
            title: "1D & 2D DP core patterns",
            detail: "Knapsack, LIS, and grid paths with space optimization.",
            completed: false,
            isToday: true,
            estimatedTime: "90 mins",
          },
          {
            id: "inf-t4",
            title: "Attempt 180-min 3-Problem SP Mock",
            detail: "Focus on locking 2 full passes before optimizing problem 3.",
            completed: false,
            estimatedTime: "180 mins",
          },
        ],
      },
      {
        id: "inf-p3",
        title: "Phase 3: Interview Readiness",
        daysLabel: "Days 11–14",
        subtitle: "OA walkthrough & CS core depth",
        tasks: [
          {
            id: "inf-t5",
            title: "OS Concurrency & DBMS Indexing review",
            detail: "Deadlocks, mutexes, B-Trees, and query optimization.",
            completed: false,
            estimatedTime: "50 mins",
          },
        ],
      },
    ],
  },
  {
    companyId: "accenture-ase",
    companyName: "Accenture ASE",
    activeDay: 1,
    totalDays: 14,
    phases: [
      {
        id: "acn-p1",
        title: "Phase 1: Foundation",
        daysLabel: "Days 1–5",
        subtitle: "Cognitive reasoning, pseudo-code & fundamentals",
        tasks: [
          {
            id: "acn-t1",
            title: "Abstract & critical reasoning timed set",
            detail: "30 questions in 25 mins for speed and pattern accuracy.",
            completed: false,
            isToday: true,
            estimatedTime: "35 mins",
          },
          {
            id: "acn-t2",
            title: "Pseudo-code & Networking MCQs",
            detail: "Review OSI basics, common protocols, and loop output questions.",
            completed: false,
            isToday: true,
            estimatedTime: "45 mins",
          },
        ],
      },
      {
        id: "acn-p2",
        title: "Phase 2: Practice & Depth",
        daysLabel: "Days 6–10",
        subtitle: "Arrays, number logic & communication",
        tasks: [
          {
            id: "acn-t3",
            title: "Solve 6 Easy–Medium Coding OA problems",
            detail: "Focus on string frequency counts, arrays, and number manipulation.",
            completed: false,
            isToday: true,
            estimatedTime: "60 mins",
          },
        ],
      },
      {
        id: "acn-p3",
        title: "Phase 3: Interview Readiness",
        daysLabel: "Days 11–14",
        subtitle: "Communication & project storytelling",
        tasks: [
          {
            id: "acn-t4",
            title: "Prepare project contribution & teamwork examples",
            detail: "Highlight collaboration, ownership, and clarity of thought.",
            completed: false,
            estimatedTime: "30 mins",
          },
        ],
      },
    ],
  },
];

export const INITIAL_AMA_QUESTIONS: AMAQuestion[] = [
  {
    id: "ama-1",
    companyId: "tcs-digital",
    companyName: "TCS Digital",
    topic: "OA & Coding",
    question:
      "Were both coding questions in TCS Digital OA strictly Easy–Medium, or should we prioritize Graphs and DP first?",
    askedBy: "Anonymous LPU Student",
    isAnonymous: true,
    askedAt: "2 days ago",
    helpfulCount: 28,
    upvotedByMe: false,
    answer: {
      text: "Focus 80% of your energy on Arrays, Strings, Two-Pointers, and HashMaps. Both questions in our LPU slot were Easy–Medium array/string manipulation — zero Graph or heavy DP questions appeared.",
      seniorName: "Aman S.",
      seniorMeta: "TCS Digital '25 • B.Tech CSE",
      answeredAt: "1 day ago",
    },
  },
  {
    id: "ama-2",
    companyId: "tcs-digital",
    companyName: "TCS Digital",
    topic: "HR & CGPA",
    question:
      "My CGPA is 7.3 — do I actually have a fair shot at getting shortlisted after clearing the OA, or do panels only pick 8.5+?",
    askedBy: "Anonymous LPU Student",
    isAnonymous: true,
    askedAt: "3 days ago",
    helpfulCount: 41,
    upvotedByMe: false,
    answer: {
      text: "You are right near the median (7.4) of LPU's shortlisted group! Once you cross the stated cut-off and perform well in the OA, interview selection depends on your SQL/DBMS fundamentals and how clearly you explain your project.",
      seniorName: "Rohan Deshmukh",
      seniorMeta: "Product '25 • Cleared 3 Drives",
      answeredAt: "2 days ago",
    },
  },
  {
    id: "ama-3",
    companyId: "capgemini",
    companyName: "Capgemini",
    topic: "SQL & DBMS",
    question:
      "How deep are the SQL questions in Capgemini's Technical round? Do they ask Window Functions or mostly Joins + GROUP BY?",
    askedBy: "Ritika S. (CSE)",
    isAnonymous: false,
    askedAt: "1 day ago",
    helpfulCount: 15,
    upvotedByMe: false,
    answer: {
      text: "Mostly INNER/LEFT JOIN, GROUP BY, HAVING, and finding second-highest salary. Knowing basic normalization (2NF/3NF) and ACID properties clearly was more than enough in our panel.",
      seniorName: "Sneha R.",
      seniorMeta: "Capgemini '25 • B.Tech CSE",
      answeredAt: "18 hours ago",
    },
  },
  {
    id: "ama-4",
    companyId: "cognizant-genc-next",
    companyName: "Cognizant GenC Next",
    topic: "Technical Round",
    question:
      "In the GenC Next Technical round, do they ask us to write live code from scratch or modify an existing snippet?",
    askedBy: "Anonymous LPU Student",
    isAnonymous: true,
    askedAt: "5 hours ago",
    helpfulCount: 9,
    upvotedByMe: false,
  },
];
