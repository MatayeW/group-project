import { useState } from "react";
import Navbar from "../../components/Navbar";
import TopBar from "../../components/TopBar";
import HomeHero from "../../components/learnerHome/HomeHero";
import LatestAnnouncement from "../../components/learnerHome/LatestAnnouncement";
import ProgressStats from "../../components/learnerHome/ProgressStats";
import YearQuestions from "../../components/learnerHome/YearQuestions";
import HomeworkCard from "../../components/learnerHome/HomeworkCard";
import HackerEarthCard from "../../components/learnerHome/HackerEarthCard";
import useAnnouncements from "../../hooks/useAnnouncements";
import useTheme from "../../hooks/useTheme";
import questions from "../../data/practiceQuestions";
import { CURRENT_USER } from "../../data/currentUser";
import {
    LEARNER_PROGRESS,
    WEEKLY_HOMEWORK,
    HACKEREARTH_UNLOCK_AT,
    CONCEPT_ORDER,
} from "../../data/learnerProgress";
import { groupByConcept, percent, questionStatus } from "../../utils/learnerHome";
import styles from "./LearnerHomePage.module.css";

// The page a learner sees right after signing in.
// Progress and homework are sample data (data/learnerProgress.js) until the backend exists;
// the questions themselves come from the real question bank (data/practiceQuestions.js).
const LearnerHomePage = () => {
    const { theme, toggleTheme } = useTheme();
    const { announcements, unreadCount } = useAnnouncements();
    const [query, setQuery] = useState("");

    const progress = LEARNER_PROGRESS;
    const concepts = groupByConcept(questions, progress, CONCEPT_ORDER);
    const yearTotal = questions.length;
    const yearCompleted = questions.filter((q) => progress.solvedIds.includes(q.id)).length;

    const homeworkItems = WEEKLY_HOMEWORK.questionIds
        .map((id) => questions.find((q) => q.id === id))
        .filter(Boolean)
        .map((q) => ({ ...q, status: questionStatus(q.id, progress) }));
    const homeworkDone = homeworkItems.filter((item) => item.status === "passed").length;

    // the concept the learner is working on now: the one holding the question in progress
    const current = questions.find((q) => q.id === progress.inProgressId);
    const currentConcept = current && concepts.find((c) => c.name === current.concept);
    const focusConcept = currentConcept && {
        name: currentConcept.name,
        percent: percent(currentConcept.completed, currentConcept.total),
    };

    return (
        <div className="layout">
            <Navbar
                unreadAnnouncements={unreadCount}
                homework={{ completed: homeworkDone, total: homeworkItems.length, due: WEEKLY_HOMEWORK.due }}
            />

            <div className={styles.page} data-theme={theme}>
                <TopBar
                    searchValue={query}
                    onSearchChange={setQuery}
                    searchPlaceholder="Search questions"
                    streak={progress.streakDays}
                    unreadCount={unreadCount}
                    theme={theme}
                    onToggleTheme={toggleTheme}
                />

                <main className={styles.main}>
                    <HomeHero
                        user={CURRENT_USER}
                        yearCompleted={yearCompleted}
                        yearTotal={yearTotal}
                        focusConcept={focusConcept}
                        homeworkDone={homeworkDone}
                        homeworkTotal={homeworkItems.length}
                    />

                    <LatestAnnouncement announcement={announcements[0]} />

                    <ProgressStats
                        user={CURRENT_USER}
                        progress={progress}
                        yearCompleted={yearCompleted}
                        yearTotal={yearTotal}
                    />

                    <div className={styles.columns}>
                        <YearQuestions
                            concepts={concepts}
                            homeworkIds={WEEKLY_HOMEWORK.questionIds}
                            initialOpen={current?.concept}
                            query={query}
                        />

                        <div className={styles.side}>
                            <HomeworkCard homework={WEEKLY_HOMEWORK} items={homeworkItems} />
                            <HackerEarthCard
                                yearCompleted={yearCompleted}
                                yearTotal={yearTotal}
                                unlockAt={HACKEREARTH_UNLOCK_AT}
                            />
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default LearnerHomePage;
