import { percent } from "../../utils/learnerHome";
import styles from "./learnerHome.module.css";

// HackerEarth level challenges open once `unlockAt` (0.8 = 80%) of the year questions are solved.
const HackerEarthCard = ({ yearCompleted, yearTotal, unlockAt }) => {
    const needed = Math.ceil(yearTotal * unlockAt);
    const remaining = Math.max(0, needed - yearCompleted);
    const unlocked = remaining === 0;
    const unlockPercent = Math.round(unlockAt * 100);

    return (
        <section className={`${styles.panel} ${styles.hackerEarth}`} aria-labelledby="hackerearth-heading">
            <div className={styles.hackerEarthHead}>
                <h2 id="hackerearth-heading">HackerEarth level challenges</h2>
                <span className={`${styles.tag} ${unlocked ? styles.tagAccent : ""}`}>
                    {unlocked ? "Open" : "Locked"}
                </span>
            </div>

            {unlocked ? (
                <>
                    <p className={styles.muted} style={{ marginTop: 8 }}>
                        You solved {unlockPercent}% of the year questions. The harder challenges are open.
                    </p>
                    {/* No HackerEarth route in App.jsx yet. Swap this for a <Link> once one exists. */}
                    <button type="button" className={`${styles.button} ${styles.primary}`} style={{ marginTop: 16 }} disabled>
                        Open challenges
                    </button>
                </>
            ) : (
                <>
                    <p className={styles.muted} style={{ marginTop: 8 }}>
                        Opens when you solve {unlockPercent}% of the year questions.
                    </p>
                    <div className={styles.unlock}>
                        <div className={styles.track}>
                            <span className={styles.fill} style={{ width: `${percent(yearCompleted, yearTotal)}%` }} />
                        </div>
                        <span className={styles.marker} style={{ left: `${unlockPercent}%` }} aria-hidden="true" />
                        <span className={styles.markerLabel} style={{ left: `${unlockPercent}%` }}>
                            {unlockPercent}%
                        </span>
                    </div>
                    <p className={styles.unlockCopy}>
                        <b className={styles.num}>
                            {remaining} more {remaining === 1 ? "question" : "questions"}
                        </b>{" "}
                        to unlock{" "}
                        <span className={styles.muted}>
                            ({needed} of {yearTotal})
                        </span>
                    </p>
                </>
            )}
        </section>
    );
};

export default HackerEarthCard;
