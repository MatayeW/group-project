import { useState } from "react";
import { Link } from "react-router-dom";
import { Check, ChevronDown } from "lucide-react";
import { percent, questionLink } from "../../utils/learnerHome";
import styles from "./learnerHome.module.css";

const QuestionStatus = ({ status }) => {
    if (status === "passed") return <Check size={16} className={styles.tick} aria-label="Passed" />;
    if (status === "in-progress")
        return <span className={`${styles.button} ${styles.primary} ${styles.small}`}>Continue</span>;
    return <span className={styles.muted}>Start</span>;
};

// The year's questions grouped by concept. One concept is open at a time.
// While the learner types in the TopBar search, every concept with a match opens.
const YearQuestions = ({ concepts, homeworkIds, initialOpen, query }) => {
    const [openName, setOpenName] = useState(initialOpen ?? null);
    const search = query.trim().toLowerCase();

    const shown = search
        ? concepts
              .map((concept) => ({
                  ...concept,
                  questions: concept.questions.filter((q) =>
                      `${q.title} ${q.concept} ${q.difficulty}`.toLowerCase().includes(search)
                  ),
              }))
              .filter((concept) => concept.questions.length > 0)
        : concepts;

    return (
        <section className={styles.panel} aria-labelledby="year-questions">
            <div className={styles.panelHead}>
                <h2 id="year-questions">Year questions</h2>
                <span className={styles.eyebrow}>By concept</span>
            </div>

            {shown.length === 0 && <p className={styles.empty}>No questions match "{query.trim()}".</p>}

            {shown.map((concept) => {
                const isOpen = search ? true : openName === concept.name;
                const listId = `concept-${concept.name.replace(/\s+/g, "-").toLowerCase()}`;

                return (
                    <div key={concept.name} className={`${styles.concept} ${isOpen ? styles.open : ""}`}>
                        <button
                            type="button"
                            className={styles.conceptToggle}
                            aria-expanded={isOpen}
                            aria-controls={listId}
                            onClick={() => setOpenName(isOpen ? null : concept.name)}
                        >
                            <span className={styles.conceptName}>{concept.name}</span>
                            <span className={styles.track} aria-hidden="true">
                                <span
                                    className={styles.fill}
                                    style={{ width: `${percent(concept.completed, concept.total)}%` }}
                                />
                            </span>
                            <span className={`${styles.conceptCount} ${styles.num}`}>
                                {concept.completed} of {concept.total}
                            </span>
                            <ChevronDown size={16} className={styles.chevron} aria-hidden="true" />
                        </button>

                        {isOpen && (
                            <ul className={styles.questionList} id={listId}>
                                {concept.questions.map((q) => (
                                    <li key={q.id}>
                                        <Link
                                            to={questionLink(q.id)}
                                            className={`${styles.question} ${q.status === "passed" ? styles.questionDone : ""}`}
                                        >
                                            <span className={styles.questionTitle}>
                                                {q.title}
                                                <span className={styles.tag}>{q.difficulty}</span>
                                                {homeworkIds.includes(q.id) && (
                                                    <span className={`${styles.tag} ${styles.tagAccent}`}>Homework</span>
                                                )}
                                            </span>
                                            <QuestionStatus status={q.status} />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                );
            })}
        </section>
    );
};

export default YearQuestions;
