import { useEffect, useState } from "react";
import { CURRENT_TEACHER } from "../data/currentUser";

// Temporary home for the announcements a mentor posts. When the backend exists, this hook is
// the only file that has to change: swap localStorage for the database calls and keep the
// { announcements, postAnnouncement, deleteAnnouncement } shape, so the page doesn't need touching.
//
// The field names (title, body, from, audience, postedAt, pinned) are the same ones the learner
// AnnouncementCard already takes, so the learner side can show these later without a new format.
// `seenBy` is the mentor-only part: how many learners have read it.
const STORAGE_KEY = "cohort51.mentorAnnouncements";

const at = (daysAgo, hours, minutes) => {
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);
    date.setHours(hours, minutes, 0, 0);
    return date.toISOString();
};

// Starter announcements shown the first time the mentor opens the page.
// Once the mentor posts or deletes anything, the saved list in localStorage takes over.
// Set this to [] to start empty.
const MOCK_ANNOUNCEMENTS = [
    {
        id: "ma1",
        title: "Week 46 homework is out",
        body: "Three loops problems, due Friday 13 Nov at 17:00. Start with Sum to N, then Character Battle.",
        from: "MD",
        audience: "All learners",
        postedAt: at(0, 8, 15),
        pinned: true,
        seenBy: 17,
    },
    {
        id: "ma2",
        title: "Live session on Thursday",
        body: "I will send one live problem to each learner during our Thursday call. Have Cohort51 open before you join.",
        from: "MD",
        audience: "All learners",
        postedAt: at(1, 16, 30),
        pinned: false,
        seenBy: 22,
    },
    {
        id: "ma3",
        title: "HackerEarth level challenges",
        body: "They open once you complete 80% of the year problems. Keep working through the concepts in order.",
        from: "MD",
        audience: "All learners",
        postedAt: at(14, 9, 0),
        pinned: false,
        seenBy: 24,
    },
];

function loadAnnouncements() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        // nothing saved yet (null) -> show the starter list; a saved [] stays empty
        return Array.isArray(saved) ? saved : MOCK_ANNOUNCEMENTS;
    } catch {
        return MOCK_ANNOUNCEMENTS;
    }
}

// pinned first, then newest first
const sortForDisplay = (items) =>
    [...items].sort(
        (a, b) => Number(b.pinned) - Number(a.pinned) || new Date(b.postedAt) - new Date(a.postedAt)
    );

const useMentorAnnouncements = () => {
    const [announcements, setAnnouncements] = useState(loadAnnouncements);

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(announcements));
        } catch {
            // storage is blocked or full: announcements still work, they just won't be remembered
        }
    }, [announcements]);

    const postAnnouncement = ({ title, body, pinned }) => {
        setAnnouncements((previous) => [
            {
                id: crypto.randomUUID(),
                title,
                body,
                pinned: Boolean(pinned),
                from: CURRENT_TEACHER.name,
                audience: "All learners",
                postedAt: new Date().toISOString(),
                seenBy: 0,
            },
            ...previous,
        ]);
    };

    const deleteAnnouncement = (id) => {
        setAnnouncements((previous) => previous.filter((item) => item.id !== id));
    };

    return { announcements: sortForDisplay(announcements), postAnnouncement, deleteAnnouncement };
};

export default useMentorAnnouncements;