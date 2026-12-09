import shared from "../learnerHome/learnerHome.module.css";
import styles from "./mentorHome.module.css";

// Class average per concept, so the mentor can see which topics need more teaching.
const ConceptProgress = ({ concepts }) => (
    <section className={shared.panel} aria-labelledby="concept-progress-heading">
        <div className={shared.panelHead}>
            <h2 id="concept-progress-heading">Progress by concept</h2>
            <span className={shared.eyebrow}>Class average</span>
        </div>

        <ul className={`${styles.barList} ${styles.barGrid}`}>
            {concepts.map((c) => (
                <li key={c.name}>
                    <div className={styles.barTop}>
                        <span className={styles.barLabel}>{c.name}</span>
                        <span className={`${styles.barValue} ${shared.num}`}>{c.percent}%</span>
                    </div>
                    <div className={shared.track} aria-hidden="true">
                        <span className={shared.fill} style={{ width: `${c.percent}%` }} />
                    </div>
                </li>
            ))}
        </ul>
    </section>
);

export default ConceptProgress;
