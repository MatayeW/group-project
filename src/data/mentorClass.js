// Sample class data for the mentor home page, used until the backend exists.
// Question ids refer to data/practiceQuestions.js. June's progress is the same
// object the learner home page uses, so both home pages show the same numbers.
import { LEARNER_PROGRESS } from "./learnerProgress";

export const MENTOR_USER = {
    name: "MD",
    role: "Mentor",
    cohort: "Cohort 51",
    status: "Online",
};

export const CLASS_UPDATED_AT = "Today 09:12";

// avgSolveSeconds and codingSecondsThisWeek are in seconds
export const CLASS_LEARNERS = [
    {
        id: "adamu",
        name: "Adamu Abdullahi",
        xp: 1480,
        online: true,
        lastActive: "Now",
        streakDays: 16,
        avgSolveSeconds: 370,
        codingSecondsThisWeek: 20400,
        note: "Top performer",
        solvedIds: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 36, 39, 40, 42, 43, 46, 48],
        inProgressId: 41,
        latestWork: { questionId: 41, label: "Submitted today 08:40", isNew: true },
    },
    {
        id: "nkosinathi",
        name: "Nkosinathi Ndlovu",
        xp: 1320,
        online: false,
        lastActive: "Yesterday 17:40",
        streakDays: 9,
        avgSolveSeconds: 525,
        codingSecondsThisWeek: 17400,
        solvedIds: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 31, 32, 33, 38, 40],
        inProgressId: 30,
        latestWork: { questionId: 40, label: "Submitted yesterday 16:20", isNew: true },
    },
    {
        id: "mataye",
        name: "Mataye Whitelhane",
        xp: 1150,
        online: true,
        lastActive: "Now",
        streakDays: 6,
        avgSolveSeconds: 690,
        codingSecondsThisWeek: 14700,
        solvedIds: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 25, 27, 28, 30, 32, 35],
        inProgressId: 23,
        latestWork: { questionId: 35, label: "Submitted Tue 14:05", isNew: false },
    },
    {
        id: "june",
        name: "June Makhubela",
        xp: 980,
        online: true,
        lastActive: "Now",
        streakDays: LEARNER_PROGRESS.streakDays,
        avgSolveSeconds: LEARNER_PROGRESS.avgSolveSeconds,
        codingSecondsThisWeek: LEARNER_PROGRESS.codingSecondsThisWeek,
        solvedIds: LEARNER_PROGRESS.solvedIds,
        inProgressId: LEARNER_PROGRESS.inProgressId,
        latestWork: { questionId: LEARNER_PROGRESS.inProgressId, label: "In progress, not submitted", isNew: false },
    },
    {
        id: "thabo",
        name: "Thabo Mokoena",
        xp: 870,
        online: true,
        lastActive: "Now",
        streakDays: 3,
        avgSolveSeconds: 940,
        codingSecondsThisWeek: 9900,
        solvedIds: [1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 13, 15, 17, 20, 24],
        inProgressId: 22,
        latestWork: { questionId: 24, label: "Submitted Mon 11:30", isNew: false },
    },
    {
        id: "lerato",
        name: "Lerato Dlamini",
        xp: 760,
        online: false,
        lastActive: "Sat 10:05",
        streakDays: 0,
        avgSolveSeconds: 1080,
        codingSecondsThisWeek: 5400,
        solvedIds: [1, 2, 3, 4, 5, 6, 7, 9, 10, 11, 14],
        inProgressId: 20,
        latestWork: { questionId: 14, label: "Submitted Fri 15:45", isNew: false },
    },
];

// messages learners sent from the code editor when they got stuck
export const LEARNER_ALERTS = [
    {
        id: "alert-june",
        learnerId: "june",
        questionId: 22,
        message: "I'm stuck on Top K Frequent Elements. My counts are right but the order comes out wrong.",
        sentAt: "Today 09:41",
    },
    {
        id: "alert-adamu",
        learnerId: "adamu",
        questionId: 41,
        message: "Is my base case wrong? My recursion runs out of stack on the bigger test.",
        sentAt: "Today 08:55",
    },
];
