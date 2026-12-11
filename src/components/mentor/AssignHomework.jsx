import { useState } from "react";
import CustomProblemForm from "./CustomProblemForm";
import useQuestionBank from "../../hooks/useQuestionBank";
import { CLASS_LEARNERS, MENTOR_USER } from "../../data/mentorClass";
import { WEEKLY_HOMEWORK } from "../../data/learnerProgress";
import styles from "./AssignHomework.module.css";

// the date (yyyy-mm-dd) of the coming Friday, used as the default due date
function nextFriday() {
    const date = new Date();
    date.setDate(date.getDate() + ((5 - date.getDay() + 7) % 7 || 7));
    return date.toLocaleDateString("en-CA");
}

const AssignHomework = ({ search = "" }) => {
    const { questions, addQuestion, assignHomework } = useQuestionBank();

    const [filter, setFilter] = useState("All");
    const [selectedIds, setSelectedIds] = useState(WEEKLY_HOMEWORK.questionIds);
    const [formOpen, setFormOpen] = useState(false);
    const [notice, setNotice] = useState("");
    const [title, setTitle] = useState("Weekly homework");
    const [due, setDue] = useState(nextFriday());
    const [note, setNote] = useState(WEEKLY_HOMEWORK.note);
    const [done, setDone] = useState("");
    const [error, setError] = useState("");

    const concepts = ["All", ...new Set(questions.map((q) => q.concept))];
    const text = search.trim().toLowerCase();
    const shown = questions.filter(
        (q) =>
            (filter === "All" || q.concept === filter) &&
            (!text || q.title.toLowerCase().includes(text))
    );
    const picked = selectedIds
        .map((id) => questions.find((q) => q.id === id))
        .filter(Boolean);

    const toggle = (id) => {
        setDone("");
        setError("");
        setSelectedIds(selectedIds.includes(id) ? selectedIds.filter((x) => x !== id) : [...selectedIds, id]);
    };

    const handleSave = (problem) => {
        const saved = addQuestion(problem);
        setSelectedIds([...selectedIds, saved.id]);
        setFilter("All");
        setFormOpen(false);
        setDone("");
        setNotice(`✓ Added “${saved.title}” to the challenge list and selected it.`);
    };

    const handleAssign = (event) => {
        event.preventDefault();
        if (!title.trim()) return setError("Give the homework a title first.");
        if (selectedIds.length === 0) return setError("Pick at least one challenge.");

        // Later: send this to the backend (POST /api/homework)
        assignHomework({
            title: title.trim(),
            due,
            note: note.trim(),
            questionIds: selectedIds,
            assignedBy: MENTOR_USER.name,
            assignedAt: new Date().toISOString(),
        });
        setError("");
        setDone(`Assigned to ${CLASS_LEARNERS.length} learners.`);
    };

    return (
        <main className={styles.main}>
            <div>
                <h1 className={styles.title}>Assign homework</h1>
                <p className={styles.intro}>Pick challenges and send them to every learner in the class.</p>
                <div className={styles.toolbar}>
                    <button
                        type="button"
                        className={styles.btnGhost}
                        aria-expanded={formOpen}
                        onClick={() => { setFormOpen(!formOpen); setNotice(""); }}
                    >
                        <span aria-hidden="true">{formOpen ? "−" : "+"}</span>{" "}
                        {formOpen ? "Hide custom problem" : "Create a custom problem"}
                    </button>
                    {notice && <span className={styles.success} role="status">{notice}</span>}
                </div>
            </div>

            {formOpen && <CustomProblemForm onSave={handleSave} onCancel={() => setFormOpen(false)} />}

            <div className={styles.layout}>
                <div className={styles.card}>
                    <div className={styles.listHead}>
                        <h2>Challenges</h2>
                        <div className={styles.filters}>
                            {concepts.map((c) => (
                                <button
                                    key={c}
                                    type="button"
                                    className={c === filter ? styles.filterOn : styles.filter}
                                    aria-pressed={c === filter}
                                    onClick={() => setFilter(c)}
                                >
                                    {c}
                                </button>
                            ))}
                        </div>
                    </div>
                    {shown.length === 0 ? (
                        <p className={styles.empty}>No challenges match.</p>
                    ) : (
                        <ul className={styles.list}>
                            {shown.map((q) => (
                                <li key={q.id}>
                                    <label className={styles.item}>
                                        <input type="checkbox" className={styles.check} checked={selectedIds.includes(q.id)} onChange={() => toggle(q.id)} />
                                        <span className={styles.itemTitle}>{q.title}{q.custom && <em className={styles.custom}> · Custom</em>}</span>
                                        <span className={styles.tag}>{q.concept}</span>
                                        <span className={`${styles.tag} ${styles[q.difficulty]}`}>{q.difficulty}</span>
                                    </label>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                <form className={`${styles.card} ${styles.side}`} onSubmit={handleAssign}>
                    <div>
                        <label className={styles.label} htmlFor="hwTitle">Title</label>
                        <input id="hwTitle" className={styles.field} value={title} onChange={(e) => setTitle(e.target.value)} />
                    </div>
                    <div>
                        <span className={styles.label}>Assign to</span>
                        <div className={`${styles.field} ${styles.assignTo}`}>
                            <span>All learners</span>
                            <span className={styles.muted}>{CLASS_LEARNERS.length}</span>
                        </div>
                    </div>
                    <div>
                        <label className={styles.label} htmlFor="hwDue">Due</label>
                        <input id="hwDue" className={styles.field} type="date" value={due} onChange={(e) => setDue(e.target.value)} />
                    </div>
                    <div>
                        <label className={styles.label} htmlFor="hwNote">Note to the class</label>
                        <textarea id="hwNote" className={styles.field} rows="3" value={note} onChange={(e) => setNote(e.target.value)} />
                    </div>
                    <div className={styles.picked}>
                        <p><b>{picked.length}</b> {picked.length === 1 ? "challenge" : "challenges"} selected</p>
                        <ul>
                            {picked.map((q) => <li key={q.id}>{q.title} · {q.concept}</li>)}
                        </ul>
                    </div>
                    <button type="submit" className={`${styles.btn} ${styles.wide}`}>Assign to all learners</button>
                    {done && <p className={styles.success} role="status">{done}</p>}
                    {error && <p className={styles.error} role="alert">{error}</p>}
                </form>
            </div>
        </main>
    );
};

export default AssignHomework;