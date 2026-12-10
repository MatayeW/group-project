import { useRef, useState } from "react";
import MentorNavbar from "../../components/mentor/MentorNavbar";
import MentorTopBar from "../../components/mentor/MentorTopBar";
import ClassHero from "../../components/mentorHome/ClassHero";
import ClassStats from "../../components/mentorHome/ClassStats";
import LearnersTable from "../../components/mentorHome/LearnersTable";
import NeedsAttention from "../../components/mentorHome/NeedsAttention";
import HomeworkProgress from "../../components/mentorHome/HomeworkProgress";
import ConceptProgress from "../../components/mentorHome/ConceptProgress";
import useTheme from "../../hooks/useTheme";
import questions from "../../data/practiceQuestions";
import { WEEKLY_HOMEWORK, CONCEPT_ORDER } from "../../data/learnerProgress";
import { MENTOR_USER, CLASS_LEARNERS, LEARNER_ALERTS, CLASS_UPDATED_AT } from "../../data/mentorClass";
import {
    summariseLearners,
    classConceptProgress,
    learnerConceptProgress,
    average,
} from "../../utils/mentorHome";
import styles from "./MentorHomePage.module.css";

// The page a mentor sees right after signing in: class statistics, the learners
// (with online status), who needs help, and how this week's homework is going.
// Learners and alerts are sample data (data/mentorClass.js) until the backend exists.
const MentorHomePage = () => {
    const { theme, toggleTheme } = useTheme();
    const [query, setQuery] = useState("");
    // the learner whose details are open; start with the first one who asked for help
    const [openId, setOpenId] = useState(LEARNER_ALERTS[0]?.learnerId ?? null);
    const tableRef = useRef(null);

    const learners = summariseLearners(CLASS_LEARNERS, questions, WEEKLY_HOMEWORK.questionIds);
    const homeworkTotal = WEEKLY_HOMEWORK.questionIds.length;
    const homeworkQuestions = WEEKLY_HOMEWORK.questionIds
        .map((id) => questions.find((q) => q.id === id))
        .filter(Boolean);

    const alertsByLearner = Object.fromEntries(LEARNER_ALERTS.map((a) => [a.learnerId, a]));
    const handedIn = learners.filter((l) => l.homeworkDone === homeworkTotal).length;
    const onlineCount = learners.filter((l) => l.online).length;

    const questionTitle = (id) => questions.find((q) => q.id === id)?.title;
    const learnerName = (id) => learners.find((l) => l.id === id)?.name ?? id;

    const search = query.trim().toLowerCase();
    const shownLearners = search
        ? learners.filter((l) => l.name.toLowerCase().includes(search))
        : learners;

    const toggleLearner = (id) => setOpenId((current) => (current === id ? null : id));

    // from an alert: clear the search, open that learner and scroll the table into view
    const viewLearner = (id) => {
        setQuery("");
        setOpenId(id);
        tableRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    return (
        <div className="layout">
            <MentorNavbar
                homework={{ handedIn, total: learners.length, due: WEEKLY_HOMEWORK.due }}
                alertCount={LEARNER_ALERTS.length}
            />

            <div className={styles.page} data-theme={theme}>
                <MentorTopBar
                    searchValue={query}
                    onSearchChange={setQuery}
                    theme={theme}
                    onToggleTheme={toggleTheme}
                />

                <main className={styles.main}>
                    <ClassHero
                        mentor={MENTOR_USER}
                        updatedAt={CLASS_UPDATED_AT}
                        learnerCount={learners.length}
                        onlineCount={onlineCount}
                        needHelpCount={LEARNER_ALERTS.length}
                        averageXp={Math.round(average(learners.map((l) => l.xp)))}
                    />

                    <ClassStats
                        averageYearPercent={Math.round(average(learners.map((l) => l.yearPercent)))}
                        yearTotal={questions.length}
                        homeworkHandedIn={handedIn}
                        learnerCount={learners.length}
                        averageSolveSeconds={average(learners.map((l) => l.avgSolveSeconds))}
                        averageCodingSeconds={average(learners.map((l) => l.codingSecondsThisWeek))}
                    />

                    <div className={styles.row}>
                        <NeedsAttention
                            alerts={LEARNER_ALERTS}
                            learnerName={learnerName}
                            questionTitle={questionTitle}
                            onViewLearner={viewLearner}
                        />
                        <HomeworkProgress
                            homework={WEEKLY_HOMEWORK}
                            questions={homeworkQuestions}
                            learners={learners}
                        />
                    </div>

                    <div ref={tableRef} className={styles.tableAnchor}>
                        <LearnersTable
                            learners={shownLearners}
                            totalCount={learners.length}
                            query={query}
                            openId={openId}
                            onToggle={toggleLearner}
                            alertsByLearner={alertsByLearner}
                            conceptsFor={(learner) => learnerConceptProgress(learner, questions, CONCEPT_ORDER)}
                            questionTitle={questionTitle}
                            homeworkTotal={homeworkTotal}
                        />
                    </div>

                    <ConceptProgress concepts={classConceptProgress(learners, questions, CONCEPT_ORDER)} />
                </main>
            </div>
        </div>
    );
};

export default MentorHomePage;
