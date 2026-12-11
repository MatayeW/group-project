import ExpandableText from "../shared/ExpandableText";
import { formatPosted } from "../../utils/dateFunctions";
import styles from "./MentorAnnouncementCard.module.css";

// One posted announcement, as the mentor sees it: who it went to, when, how many learners
// have read it, and a Delete button. (The learner version, with Mark as read and replies,
// is learnerAnnouncements/AnnouncementCard.)
const MentorAnnouncementCard = ({ announcement, learnerCount, onDelete }) => {
    const { title, body, from, audience, postedAt, pinned, seenBy } = announcement;

    return (
        <article className={styles.card}>
            <header className={styles.titleRow}>
                <h3 className={styles.title}>{title}</h3>
                {pinned && <span className={styles.badge}>Pinned</span>}
            </header>

            <p className={styles.meta}>
                {from} · <time dateTime={postedAt}>{formatPosted(postedAt)}</time> · {audience}
            </p>

            <ExpandableText text={body} lines={3} className={styles.body} />

            <footer className={styles.footer}>
                <span className={styles.seen}>
                    Seen by {seenBy} of {learnerCount} learners
                </span>
                <button
                    type="button"
                    className={styles.delete}
                    onClick={() => onDelete(announcement)}
                    aria-label={`Delete ${title}`}
                >
                    Delete
                </button>
            </footer>
        </article>
    );
};

export default MentorAnnouncementCard;