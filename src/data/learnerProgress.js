// Sample progress for the signed-in learner, used by the home page until the backend exists.
// Question ids refer to data/practiceQuestions.js.

export const LEARNER_PROGRESS = {
    // questions the learner has passed every test on
    solvedIds: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 16, 17, 20],

    // the question the learner is working on now (opened, not yet passed)
    inProgressId: 22,

    streakDays: 4,
    passRate: 81, // percent of submissions that passed

    // time statistics, in seconds
    avgSolveSeconds: 860,
    fastestSolveSeconds: 245,
    codingSecondsThisWeek: 11400,
    timedSolves: 9,
};

// This week's homework, set by the mentor.
export const WEEKLY_HOMEWORK = {
    assignedBy: "MD",
    due: "Friday",
    dueLabel: "Due Fri 11 Dec",
    note: "Try each one on paper with a small array before you write any code.",
    questionIds: [20, 22, 23],
};

// The HackerEarth level challenges open once this share of the year questions is solved.
export const HACKEREARTH_UNLOCK_AT = 0.8;

// The order concepts are shown on the home page. A concept in the question bank
// that is not listed here is added at the end.
export const CONCEPT_ORDER = [
    "Strings",
    "Arrays",
    "Math",
    "Searching",
    "Stacks",
    "Recursion",
    "Matrices",
    "Dynamic Programming",
    "Graphs",
    "Bit Manipulation",
];
