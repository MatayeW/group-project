import { percent } from "../../utils/learnerHome";
import shared from "../learnerHome/learnerHome.module.css";
import styles from "./mentorHome.module.css";

// This week's homework: how many learners have passed each question.
const HomeworkProgress = ({ homework, questions, learners }) => (
    <section className={shared.panel} aria-labelledby="homework-progress-heading">
        <div className={shared.panelHead}>
            <div>
                <h2 id="homework-progress-heading">This week's homework</h2>
                <p>Set by you · {homework.dueLabel}</p>
            </div>
        </div>

        <ul className={styles.barList}>
            {questions.map((q) => {
                const passed = learners.filter((l) => l.solvedIds.includes(q.id)).length;
                return (
                    <li key={q.id}>
                        <div className={styles.barTop}>
                            <span className={styles.barLabel}>{q.title}</span>
                            <span className={`${styles.barValue} ${shared.num}`}>
                                {passed} of {learners.length} passed
                            </span>
                        </div>
                        <div className={shared.track} aria-hidden="true">
                            <span className={shared.fill} style={{ width: `${percent(passed, learners.length)}%` }} />
                        </div>
                    </li>
                );
            })}
        </ul>
    </section>
);

export default HomeworkProgress;
