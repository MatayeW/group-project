import shared from "../learnerHome/learnerHome.module.css";
import styles from "./mentorHome.module.css";

// Alerts learners sent when they got stuck. "View learner" opens that learner in the table.
const NeedsAttention = ({ alerts, learnerName, questionTitle, onViewLearner }) => (
    <section className={shared.panel} aria-labelledby="needs-attention-heading">
        <div className={shared.panelHead}>
            <h2 id="needs-attention-heading">Needs attention</h2>
            <span className={shared.eyebrow}>{alerts.length} open</span>
        </div>

        {alerts.length === 0 ? (
            <p className={shared.empty}>Nobody is stuck right now.</p>
        ) : (
            <ul className={styles.alertList}>
                {alerts.map((alert) => (
                    <li key={alert.id} className={styles.alert}>
                        <div className={styles.alertHead}>
                            <b>{learnerName(alert.learnerId)}</b>
                            <span className={shared.muted} style={{ fontSize: 12 }}>
                                {alert.sentAt}
                            </span>
                        </div>
                        <p className={shared.muted} style={{ fontSize: 12, marginTop: 2 }}>
                            {questionTitle(alert.questionId)}
                        </p>
                        <p className={styles.alertMessage}>“{alert.message}”</p>
                        <button
                            type="button"
                            className={`${shared.button} ${shared.primary} ${shared.small}`}
                            onClick={() => onViewLearner(alert.learnerId)}
                        >
                            View learner
                        </button>
                    </li>
                ))}
            </ul>
        )}
    </section>
);

export default NeedsAttention;
