import { useMemo, useSyncExternalStore } from "react";
import baseQuestions, { levelXp, topicXp } from "../data/practiceQuestions";

// The question list the mentor pages share: every question in data/practiceQuestions.js
// plus the custom problems a mentor creates on the Assign homework page.
// Custom problems and the assigned homework are saved in localStorage until the backend exists.
const CUSTOM_KEY = "cohort51.customQuestions";
const HOMEWORK_KEY = "cohort51.assignedHomework";

// the concepts a problem can belong to (the same ones used for XP)
export const CONCEPTS = Object.keys(topicXp);
export const LEVELS = Object.keys(levelXp);

// XP a question is worth: level XP + topic XP (same rule as practiceQuestions.js)
export const calculateXp = (difficulty, concept) =>
    (levelXp[difficulty] ?? 0) + (topicXp[concept] ?? 0);

// how long the mentor should allow, unless the question sets its own time
export const suggestedMinutes = (question) =>
    question.minutes ?? { Easy: 10, Medium: 15, Hard: 25 }[question.difficulty] ?? 15;

const isObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value);

function load(key, fallback, isValid) {
    try {
        const saved = JSON.parse(localStorage.getItem(key));
        return isValid(saved) ? saved : fallback;
    } catch {
        return fallback;
    }
}

// One shared store, like useAnnouncements: when the Assign homework page adds a problem,
// the Live sessions page sees it straight away.
let state = {
    custom: load(CUSTOM_KEY, [], Array.isArray),
    homework: load(HOMEWORK_KEY, null, isObject),
};
const listeners = new Set();

const subscribe = (listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
};

const getSnapshot = () => state;

function update(changes) {
    state = { ...state, ...changes };
    try {
        localStorage.setItem(CUSTOM_KEY, JSON.stringify(state.custom));
        localStorage.setItem(HOMEWORK_KEY, JSON.stringify(state.homework));
    } catch {
        // storage is blocked or full: it still works, it just won't be remembered
    }
    listeners.forEach((listener) => listener());
}

// saves a new problem with the next free id and returns it
const addQuestion = (question) => {
    const allIds = [...baseQuestions, ...state.custom].map((q) => q.id);
    const saved = { ...question, id: Math.max(...allIds) + 1, custom: true };
    update({ custom: [...state.custom, saved] });
    return saved;
};

const assignHomework = (homework) => update({ homework });

const useQuestionBank = () => {
    const current = useSyncExternalStore(subscribe, getSnapshot);
    const questions = useMemo(() => [...baseQuestions, ...current.custom], [current.custom]);

    return {
        questions,
        customQuestions: current.custom,
        homework: current.homework,
        addQuestion,
        assignHomework,
    };
};

export default useQuestionBank;