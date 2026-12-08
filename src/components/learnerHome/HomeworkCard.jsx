import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { questionLink } from "../../utils/learnerHome";
import styles from "./learnerHome.module.css";

const HomeworkAction = ({ item }) => {
    if (item.status === "passed")
        return (
            <span className={`${styles.tag} ${styles.tagAccent}`}>
                <Check size={12} aria-hidden="true" /> Passed
            </span>
        );
    const isStarted = item.status === "in-progress";
    return (
        <Link
            to={questionLink(item.id)}
            className={`${styles.button} ${styles.small} ${isStarted ? styles.primary : styles.secondary}`}
        >
            {isStarted ? "Continue" : "Start"}
        </Link>
    );
};

// This week's homework from the mentor. `items` are questions with a status.
const HomeworkCard = ({ homework, items }) => {
    const done = items.filter((item) => item.status === "passed").length;

    return (
        <section className={styles.panel} aria-labelledby="homework-heading">
            <div className={styles.panelHead}>
                <div>
                    <h2 id="homework-heading">Homework this week</h2>
                    <p>
                        Assigned by {homework.assignedBy} · {done} of {items.length} done
                    </p>
                </div>
                <span className={`${styles.tag} ${styles.tagStreak}`}>{homework.dueLabel}</span>
            </div>

            <ul className={styles.homeworkList}>
                {items.map((item) => (
                    <li key={item.id}>
                        {item.status === "passed" ? (
                            <span className={styles.homeworkDone}>{item.title}</span>
                        ) : (
                            <b>{item.title}</b>
                        )}
                        <HomeworkAction item={item} />
                    </li>
                ))}
            </ul>

            {homework.note && <p className={styles.homeworkNote}>“{homework.note}”</p>}
        </section>
    );
};

export default HomeworkCard;
