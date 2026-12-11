import { useEffect, useId, useRef, useState } from "react";
import styles from "./MentorNoteForm.module.css";

const LEARNER_COUNT = 24;
const CONCEPTS = ["Strings", "Arrays", "Loops", "Functions", "Objects", "OOP", "Recursion"];

// The "Post a note" card. Pass a `note` to edit it, or nothing to write a new one.
// The page gives this form a `key`, so switching between notes starts it fresh.
const MentorNoteForm = ({ note = null, onSubmit, onCancelEdit }) => {
    const [title, setTitle] = useState(note?.title ?? "");
    const [label, setLabel] = useState(note?.label ?? "");
    const [message, setMessage] = useState(note?.message ?? "");
    const [attachment, setAttachment] = useState(note?.attachment ?? "");
    const [error, setError] = useState("");

    const titleRef = useRef(null);
    const fileRef = useRef(null);

    const uid = useId();
    const titleId = `${uid}-title`;
    const labelId = `${uid}-concept`;
    const messageId = `${uid}-note`;
    const fileId = `${uid}-file`;

    const editing = note !== null;

    // starting an edit brings you straight to the form, even when the layout is stacked
    useEffect(() => {
        if (editing) titleRef.current?.focus();
    }, [editing]);

    const clearFile = () => {
        setAttachment("");
        if (fileRef.current) fileRef.current.value = "";
    };

    const resetForm = () => {
        setTitle("");
        setLabel("");
        setMessage("");
        clearFile();
        setError("");
    };

    // Only the file's name is kept for now. Sending the real file to learners
    // needs file storage, which comes with the backend.
    const handleFileChange = (e) => {
        const picked = e.target.files?.[0];
        setAttachment(picked ? picked.name : "");
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title.trim() || !label || !message.trim()) {
            setError("Add a title, choose a concept and write a note.");
            return;
        }

        onSubmit({
            id: note?.id ?? null,
            title: title.trim(),
            label,
            message: message.trim(),
            attachment: attachment || undefined,
        });

        // an edit closes itself (the page swaps the form); a new note just empties it
        if (!editing) resetForm();
    };

    return (
        <form className={styles.card} onSubmit={handleSubmit} noValidate>
            <h2 className={styles.heading}>{editing ? "Edit note" : "Post a note"}</h2>

            <div className={styles.field}>
                <label className={styles.label} htmlFor={titleId}>Title</label>
                <input
                    ref={titleRef}
                    id={titleId}
                    className={styles.control}
                    type="text"
                    placeholder="Closures in plain words"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
            </div>

            <div className={styles.field}>
                <label className={styles.label} htmlFor={labelId}>Concept</label>
                <select
                    id={labelId}
                    className={styles.control}
                    value={label}
                    onChange={(e) => setLabel(e.target.value)}
                >
                    <option value="" disabled>Select a concept</option>
                    {CONCEPTS.map((concept) => (
                        <option key={concept} value={concept}>{concept}</option>
                    ))}
                </select>
            </div>

            <div className={styles.field}>
                <label className={styles.label} htmlFor={messageId}>Note</label>
                <textarea
                    id={messageId}
                    className={`${styles.control} ${styles.textarea}`}
                    placeholder="Explain the concept, add an example, point out a common mistake"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                />
            </div>

            <div className={styles.field}>
                <label className={styles.label} htmlFor={fileId}>
                    Attachment <span className={styles.optional}>· optional</span>
                </label>
                <div className={styles.fileBox}>
                    <input
                        ref={fileRef}
                        id={fileId}
                        className={styles.fileInput}
                        type="file"
                        onChange={handleFileChange}
                    />
                </div>
                {attachment && (
                    <p className={styles.attached}>
                        Learners will see: {attachment}
                        <button type="button" className={styles.remove} onClick={clearFile}>
                            Remove
                        </button>
                    </p>
                )}
            </div>

            <div className={styles.field}>
                <span className={styles.label}>Share with</span>
                <div className={styles.shareWith}>
                    <span>All learners</span>
                    <span className={styles.count}>{LEARNER_COUNT}</span>
                </div>
            </div>

            {error && <p className={styles.error} role="alert">{error}</p>}

            <button type="submit" className={styles.submit}>
                {editing ? "Save changes" : <>Post and share <span aria-hidden="true">→</span></>}
            </button>

            {editing && (
                <button type="button" className={styles.cancel} onClick={onCancelEdit}>
                    Cancel edit
                </button>
            )}

            <p className={styles.footnote}>
                {editing
                    ? "Learners will see the updated note."
                    : "Learners see a new note on their Learning page."}
            </p>
        </form>
    );
};

export default MentorNoteForm;