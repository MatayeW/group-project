import { Link } from "react-router-dom";
import { formatPosted } from "../../utils/dateFunctions";
import styles from "./learnerHome.module.css";

// The newest (or pinned) announcement, with a link to the Announcements page.
const LatestAnnouncement = ({ announcement }) => {
    if (!announcement) return null;

    return (
        <section className={`${styles.panel} ${styles.announcement}`} aria-labelledby="latest-announcement">
            <div>
                <p className={styles.eyebrow}>
                    Announcement · {announcement.from} · {formatPosted(announcement.postedAt)}
                    {announcement.isUnread && " · New"}
                </p>
                <h2 id="latest-announcement">{announcement.title}</h2>
                <p className={styles.announcementBody}>{announcement.body}</p>
            </div>
            <Link to="/announcements" className={`${styles.button} ${styles.secondary}`}>
                All announcements
            </Link>
        </section>
    );
};

export default LatestAnnouncement;
