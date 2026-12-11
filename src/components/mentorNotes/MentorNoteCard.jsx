import { Pencil, Trash2 } from "lucide-react";
import ExpandableText from "../shared/ExpandableText";
import { formatPosted } from "../../utils/dateFunctions";
import styles from "./MentorNoteCard.module.css";

const LEARNER_COUNT = 24;

// One posted note, as the mentor sees it: who it was shared with, when, and Edit / Delete.
const MentorNoteCard = ({ note, onEdit, onDelete }) => {
    const { title, label, message, attachment, postedAt, updatedAt } = note;

    return (
        <article className={styles.card}>
            <header className={styles.header}>
                <h3 className={styles.title}>{title}</h3>
                <span className={styles.tag}>{label}</span>
            </header>

            <p className={styles.meta}>
                Shared with all {LEARNER_COUNT} learners · {formatPosted(postedAt)}
                {updatedAt && " · Edited"}
            </p>

            <ExpandableText text={message} lines={4} className={styles.message} />

            {attachment && <span className={styles.attachment}>Attachment · {attachment}</span>}

            <div className={styles.actions}>
                <button type="button" className={styles.action} onClick={() => onEdit(note)}>
                    <Pencil size={13} aria-hidden="true" /> Edit
                </button>
                <button
                    type="button"
                    className={`${styles.action} ${styles.danger}`}
                    onClick={() => onDelete(note)}
                >
                    <Trash2 size={13} aria-hidden="true" /> Delete
                </button>
            </div>
        </article>
    );
};

export default MentorNoteCard;