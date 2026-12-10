import { formatDuration, percent } from "../../utils/learnerHome";
import shared from "../learnerHome/learnerHome.module.css";

// Class-wide statistics: year progress, homework handed in, and time statistics.
const ClassStats = ({ averageYearPercent, yearTotal, homeworkHandedIn, learnerCount, averageSolveSeconds, averageCodingSeconds }) => {
    const homeworkPercent = percent(homeworkHandedIn, learnerCount);

    return (
        <section className={shared.stats} aria-label="Class progress">
                <div className={`${shared.panel} ${shared.stat}`}>
                    <div className={shared.statRow}>
                        <span>Average year progress</span>
                        <span className={shared.num}>{yearTotal} questions in the year</span>
                    </div>
                    <p className={`${shared.statValue} ${shared.num}`}>{averageYearPercent}%</p>
                    <div
                        className={shared.track}
                        style={{ marginTop: 8 }}
                        role="progressbar"
                        aria-label="Average year progress"
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={averageYearPercent}
                    >
                        <span className={shared.fill} style={{ width: `${averageYearPercent}%` }} />
                    </div>
                </div>

                <div className={`${shared.panel} ${shared.stat}`}>
                    <p className={shared.statRow}>Homework handed in</p>
                    <p className={`${shared.statValue} ${shared.num}`}>
                        {homeworkHandedIn} <small>of {learnerCount}</small>
                    </p>
                    <div className={shared.track} style={{ marginTop: 8 }} aria-hidden="true">
                        <span className={shared.fill} style={{ width: `${homeworkPercent}%` }} />
                    </div>
                </div>

                <div className={`${shared.panel} ${shared.stat}`}>
                    <p className={shared.statRow}>Avg solve time</p>
                    <p className={`${shared.statValue} ${shared.num}`}>{formatDuration(averageSolveSeconds)}</p>
                    <p className={shared.muted} style={{ marginTop: 6, fontSize: 12 }}>
                        {formatDuration(averageCodingSeconds)} coding per learner this week
                    </p>
                </div>
        </section>
    );
};

export default ClassStats;
