import { useEffect, useState } from "react";
import { CURRENT_TEACHER } from "../data/currentUser";

// Temporary home for the notes a mentor posts. When the backend exists, this hook is the
// only file that has to change: swap localStorage for the database calls and keep the
// { notes, saveNote, deleteNote } shape, so the pages that use it don't need touching.
//
// The field names (title, label, message, attachment, from) are the same ones PublicNotes
// already takes, so the learner side can show these notes later without a new data format.
const STORAGE_KEY = "cohort51.mentorNotes";

// Starter notes shown the first time the mentor opens the Learning page.
// Once the mentor posts, edits or deletes anything, the saved list in
// localStorage takes over (see hooks/useMentorNotes.js). Set this to [] to start empty.
const MOCK_MENTOR_NOTES = [
    {
        id: "mn1",
        title: "Loops: where they start and stop",
        label: "Loops",
        from: "MD",
        postedAt: "2026-11-19T08:30:12",
        message: "Most loop bugs are off-by-one. Before you run a loop, say out loud how many times it should repeat, then check the first and last value of i. A loop from 0 while i < n runs n times; change < to <= and it runs n + 1 times.",
    },
    {
        id: "mn2",
        title: "Array methods cheat sheet",
        label: "Arrays",
        from: "MD",
        postedAt: "2026-11-09T08:40:10",
        message: "map changes every item and returns a new array of the same length. filter keeps the items that pass a test. reduce folds the array into one value. None of them change the original array.",
        attachment: "array-methods.pdf",
    },
    {
        id: "mn3",
        title: "Functions: parameters vs arguments",
        label: "Functions",
        from: "MD",
        postedAt: "2026-11-05T10:30:45",
        message: "Parameters are the names in the function definition. Arguments are the values you pass when you call it. If a function returns undefined, check that you wrote return and did not only console.log the answer.",
    },
];

function loadNotes() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        // nothing saved yet (null) -> show the starter notes; a saved [] stays empty
        return Array.isArray(saved) ? saved : MOCK_MENTOR_NOTES;
    } catch {
        return MOCK_MENTOR_NOTES;
    }
}

const sortNewestFirst = (notes) =>
    [...notes].sort((a, b) => new Date(b.postedAt) - new Date(a.postedAt));

const useMentorNotes = () => {
    const [notes, setNotes] = useState(loadNotes);

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
        } catch {
            // storage is blocked or full: notes still work, they just won't be remembered
        }
    }, [notes]);

    // a note with an id is an edit; a note without one is new
    const saveNote = ({ id, title, label, message, attachment }) => {
        setNotes((previous) => {
            if (id) {
                // editing keeps the original posted time and author
                return previous.map((note) =>
                    note.id === id
                        ? { ...note, title, label, message, attachment, updatedAt: new Date().toISOString() }
                        : note
                );
            }

            const now = new Date().toISOString();
            return [
                { id: crypto.randomUUID(), title, label, message, attachment, from: CURRENT_TEACHER.name, postedAt: now },
                ...previous,
            ];
        });
    };

    const deleteNote = (id) => {
        setNotes((previous) => previous.filter((note) => note.id !== id));
    };

    return { notes: sortNewestFirst(notes), saveNote, deleteNote };
};

export default useMentorNotes;