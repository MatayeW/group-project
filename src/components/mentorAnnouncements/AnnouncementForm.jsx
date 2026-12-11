import { useId, useState } from "react";
import styles from "./AnnouncementForm.module.css";

// The "New announcement" card. It only collects what the mentor typed and hands it to
// onSubmit({ title, body, pinned }); the page decides what happens to it.
const AnnouncementForm = ({ learnerCount, onSubmit }) => {
    const [title, setTitle] = useState("");
    const [message, setMessage] = useState("");
    const [pinned, setPinned] = useState(false);
    const [error, setError] = useState("");

    const uid = useId();
    const titleId = `${uid}-title`;
    const messageId = `${uid}-message`;
    const pinId = `${uid}-pin`;

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title.trim() || !message.trim()) {
            setError("Add a title and write a message.");
            return;
        }

        onSubmit({ title: title.trim(), body: message.trim(), pinned });

        setTitle("");
        setMessage("");
        setPinned(false);
        setError("");
    };

    return (
        <form className={styles.card} onSubmit={handleSubmit} noValidate>
            <h2 className={styles.heading}>New announcement</h2>

            <div className={styles.field}>
                <label className={styles.label} htmlFor={titleId}>Title</label>
                <input
                    id={titleId}
                    className={styles.control}
                    type="text"
                    maxLength={80}
                    placeholder="What is this about?"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
            </div>

            <div className={styles.field}>
                <label className={styles.label} htmlFor={messageId}>Message</label>
                <textarea
                    id={messageId}
                    className={`${styles.control} ${styles.textarea}`}
                    maxLength={1000}
                    placeholder="Write the announcement"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                />
            </div>

            <div className={styles.field}>
                <span className={styles.label}>Send to</span>
                <div className={styles.sendTo}>
                    <span>All learners</span>
                    <span className={styles.count}>{learnerCount}</span>
                </div>
            </div>

            <div className={styles.pin}>
                <input
                    id={pinId}
                    type="checkbox"
                    checked={pinned}
                    onChange={(e) => setPinned(e.target.checked)}
                />
                <label htmlFor={pinId}>Pin to the top</label>
            </div>

            {error && <p className={styles.error} role="alert">{error}</p>}

            <button type="submit" className={styles.submit}>
                Post announcement <span aria-hidden="true">→</span>
            </button>

            <p className={styles.footnote}>Learners are notified as soon as you post.</p>
        </form>
    );
};

export default AnnouncementForm;