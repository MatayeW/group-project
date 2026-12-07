import { formatDuration, percent } from "../../utils/learnerHome";
import styles from "./learnerHome.module.css";

// Year progress, XP and rank, pass rate and streak, then the time statistics.
const ProgressStats = ({ user, progress, yearCompleted, yearTotal }) => {
    const yearPercent = percent(yearCompleted, yearTotal);

    const timeStats = [
        { label: "Avg solve time", value: formatDuration(progress.avgSolveSeconds) },
        { label: "Fastest solve", value: formatDuration(progress.fastestSolveSeconds) },
        { label: "Time coding this week", value: formatDuration(progress.codingSecondsThisWeek) },
        {
            label: "Timed solves",
            value: (
                <>
                    {progress.timedSolves} <small>of {yearCompleted}</small>
                </>
            ),
        },
    ];

    return (
        <>
            <section className={styles.stats} aria-label="Progress">
                <div className={`${styles.panel} ${styles.stat}`}>
                    <div className={styles.statRow}>
                        <span>Year progress</span>
                        <span className={styles.num}>
                            {yearCompleted} of {yearTotal} questions
                        </span>
                    </div>
                    <p className={`${styles.statValue} ${styles.num}`}>{yearPercent}%</p>
                    <div
                        className={styles.track}
                        style={{ marginTop: 8 }}
                        role="progressbar"
                        aria-label="Year progress"
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={yearPercent}
                    >
                        <span className={styles.fill} style={{ width: `${yearPercent}%` }} />
                    </div>
                </div>

                <div className={`${styles.panel} ${styles.stat}`}>
                    <p className={styles.statRow}>XP · Rank</p>
                    <p className={`${styles.statValue} ${styles.num}`}>
                        {user.xp} <small>Rank {user.rank}</small>
                    </p>
                </div>

                <div className={`${styles.panel} ${styles.stat}`}>
                    <p className={styles.statRow}>Pass rate · Streak</p>
                    <p className={`${styles.statValue} ${styles.num}`}>
                        {progress.passRate}% <small>{progress.streakDays} days</small>
                    </p>
                </div>
            </section>

            <section className={`${styles.panel} ${styles.timeStats}`} aria-label="Time statistics">
                {timeStats.map((item) => (
                    <div key={item.label}>
                        <p className={styles.muted}>{item.label}</p>
                        <p className={`${styles.statValue} ${styles.num}`}>{item.value}</p>
                    </div>
                ))}
            </section>
        </>
    );
};

export default ProgressStats;
