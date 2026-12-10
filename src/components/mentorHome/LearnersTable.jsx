import { Fragment } from "react";
import { ChevronDown } from "lucide-react";
import { formatDuration } from "../../utils/learnerHome";
import { getInitials } from "../../utils/getInitials";
import shared from "../learnerHome/learnerHome.module.css";
import styles from "./mentorHome.module.css";

const OnlineAvatar = ({ name, online }) => (
    <span className={styles.avatar} title={online ? "Online" : "Offline"}>
        {getInitials(name)}
        <span className={`${styles.dot} ${online ? styles.dotOnline : ""}`} />
    </span>
);

// Everything about one learner, shown under their row when it is opened.
const LearnerDetail = ({ learner, concepts, alert, questionTitle, homeworkTotal }) => (
    <div className={styles.detail}>
        <div>
            <h3>Progress by concept</h3>
            {concepts.map((c) => (
                <div key={c.name} className={styles.conceptRow}>
                    <span>{c.name}</span>
                    <span className={shared.track}>
                        <span className={shared.fill} style={{ width: `${c.percent}%` }} />
                    </span>
                    <span className={shared.num}>
                        {c.completed}/{c.total}
                    </span>
                </div>
            ))}
        </div>

        <dl className={styles.facts}>
            {alert && (
                <div>
                    <dt>Alert · {alert.sentAt}</dt>
                    <dd className={styles.quote}>“{alert.message}”</dd>
                </div>
            )}
            <div>
                <dt>Working on</dt>
                <dd>{questionTitle(learner.inProgressId) ?? "Nothing open"}</dd>
            </div>
            <div>
                <dt>Latest work</dt>
                <dd>
                    {questionTitle(learner.latestWork.questionId)} · {learner.latestWork.label}
                </dd>
            </div>
            <div>
                <dt>Homework this week</dt>
                <dd>
                    {learner.homeworkDone} of {homeworkTotal} passed
                </dd>
            </div>
            <div>
                <dt>Streak · time coding this week</dt>
                <dd>
                    {learner.streakDays} days · {formatDuration(learner.codingSecondsThisWeek)}
                </dd>
            </div>
        </dl>
    </div>
);

// The class list. Click a row (or press Enter on it) to open that learner's detail.
const LearnersTable = ({
    learners,
    totalCount,
    query,
    openId,
    onToggle,
    alertsByLearner,
    conceptsFor,
    questionTitle,
    homeworkTotal,
}) => (
    <section className={shared.panel} aria-labelledby="learners-heading">
        <div className={shared.panelHead}>
            <h2 id="learners-heading">Learners</h2>
            <span className={shared.eyebrow}>
                {learners.length === totalCount ? `${totalCount} learners` : `${learners.length} of ${totalCount}`}
            </span>
        </div>

        {learners.length === 0 ? (
            <p className={shared.empty}>No learners match "{query.trim()}".</p>
        ) : (
            <div className={styles.tableWrap}>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th scope="col">#</th>
                            <th scope="col">Learner</th>
                            <th scope="col">XP</th>
                            <th scope="col">Year progress</th>
                            <th scope="col">Homework</th>
                            <th scope="col">Avg solve</th>
                            <th scope="col">Latest work</th>
                            <th scope="col">Alert</th>
                            <th scope="col">
                                <span className={shared.muted} style={{ position: "absolute", left: -9999 }}>
                                    Details
                                </span>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {learners.map((learner) => {
                            const isOpen = openId === learner.id;
                            const alert = alertsByLearner[learner.id];
                            return (
                                <Fragment key={learner.id}>
                                    <tr
                                        className={`${styles.row} ${isOpen ? styles.rowOpen : ""}`}
                                        tabIndex={0}
                                        aria-expanded={isOpen}
                                        onClick={() => onToggle(learner.id)}
                                        onKeyDown={(e) => {
                                            if (e.key === "Enter" || e.key === " ") {
                                                e.preventDefault();
                                                onToggle(learner.id);
                                            }
                                        }}
                                    >
                                        <td className={`${styles.rank} ${shared.num}`}>{learner.rank}</td>
                                        <td>
                                            <span className={styles.learner}>
                                                <OnlineAvatar name={learner.name} online={learner.online} />
                                                <span>
                                                    <span className={styles.learnerName}>{learner.name}</span>
                                                    <span className={styles.learnerMeta}>
                                                        {learner.online ? "Online" : `Offline · last seen ${learner.lastActive}`}
                                                        {learner.note && ` · ${learner.note}`}
                                                    </span>
                                                </span>
                                            </span>
                                        </td>
                                        <td>
                                            <span className={`${shared.tag} ${shared.tagAccent} ${shared.num}`}>
                                                {learner.xp} XP
                                            </span>
                                        </td>
                                        <td>
                                            <span className={styles.progressCell}>
                                                <span className={shared.track}>
                                                    <span className={shared.fill} style={{ width: `${learner.yearPercent}%` }} />
                                                </span>
                                                <span className={`${styles.progressValue} ${shared.num}`}>
                                                    {learner.yearPercent}%
                                                </span>
                                            </span>
                                        </td>
                                        <td className={shared.num}>
                                            {learner.homeworkDone}/{homeworkTotal}
                                        </td>
                                        <td className={shared.num}>{formatDuration(learner.avgSolveSeconds)}</td>
                                        <td>
                                            {learner.latestWork.isNew ? (
                                                <span className={styles.newWork}>{learner.latestWork.label}</span>
                                            ) : (
                                                <span className={shared.muted}>{learner.latestWork.label}</span>
                                            )}
                                        </td>
                                        <td>
                                            {alert ? (
                                                <span className={`${shared.tag} ${styles.helpTag}`}>Needs you</span>
                                            ) : (
                                                <span className={shared.muted}>None</span>
                                            )}
                                        </td>
                                        <td>
                                            <ChevronDown size={16} className={styles.chevron} aria-hidden="true" />
                                        </td>
                                    </tr>

                                    {isOpen && (
                                        <tr>
                                            <td colSpan={9} className={styles.detailCell}>
                                                <LearnerDetail
                                                    learner={learner}
                                                    concepts={conceptsFor(learner)}
                                                    alert={alert}
                                                    questionTitle={questionTitle}
                                                    homeworkTotal={homeworkTotal}
                                                />
                                            </td>
                                        </tr>
                                    )}
                                </Fragment>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        )}
    </section>
);

export default LearnersTable;
