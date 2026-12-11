import { useState, useEffect } from "react";
import { CLASS_LEARNERS } from "../../data/mentorClass";
import useQuestionBank, { suggestedMinutes } from "../../hooks/useQuestionBank";
import styles from "./MentorLiveSessions.module.css";

// Problems already sent, so the list is not empty. Later this comes from the backend.
// "to" is a learner id from data/mentorClass.js
const STARTING_PROBLEMS = [
    { id: 1, to: "adamu", title: "Sum to N", concept: "Loops", difficulty: "Easy", mins: 10, left: 0, status: "Submitted", result: "3/3 tests passed · 4m 20s used", when: "Yesterday" },
    { id: 2, to: "june", title: "Count Vowels", concept: "Strings", difficulty: "Easy", mins: 10, left: 372, status: "Solving", when: "Today 08:40" },
];

const formatClock = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const rest = seconds % 60;
    return String(minutes).padStart(2, "0") + ":" + String(rest).padStart(2, "0");
};

// [[3, 9, 2], 5] is shown as: [3,9,2], 5
const showArguments = (input) => input.map((value) => JSON.stringify(value)).join(", ");

const MentorLiveSessions = ({ search = "" }) => {
    const { questions } = useQuestionBank();

    const [problems, setProblems] = useState(STARTING_PROBLEMS);
    const [to, setTo] = useState(CLASS_LEARNERS[0].id);
    const [questionId, setQuestionId] = useState(questions[0].id);
    const [mins, setMins] = useState(suggestedMinutes(questions[0]));
    const [meetLink, setMeetLink] = useState("");
    const [message, setMessage] = useState("The learner gets it the moment you send.");
    const [sentTo, setSentTo] = useState("");

    // count down every second for problems that are still being solved
    useEffect(() => {
        const timer = setInterval(() => {
            setProblems((current) =>
                current.map((p) =>
                    p.status === "Solving" && p.left > 0 ? { ...p, left: p.left - 1 } : p
                )
            );
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const question = questions.find((q) => q.id === questionId) ?? questions[0];
    const concepts = [...new Set(questions.map((q) => q.concept))];
    const allTests = [
        ...(question.visibleTests ?? []).map((t) => ({ ...t, hidden: false })),
        ...(question.hiddenTests ?? []).map((t) => ({ ...t, hidden: true })),
    ];

    const learnerName = (id) => CLASS_LEARNERS.find((l) => l.id === id)?.name ?? id;

    // picking a question fills in the rest; the time goes back to that question's suggested time
    const chooseQuestion = (event) => {
        const picked = questions.find((q) => q.id === Number(event.target.value));
        setQuestionId(picked.id);
        setMins(suggestedMinutes(picked));
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        const minutes = Math.max(1, Number(mins) || 15);

        const newProblem = {
            id: problems.length + 1,
            to,
            questionId: question.id,
            title: question.title,
            concept: question.concept,
            difficulty: question.difficulty,
            mins: minutes,
            left: minutes * 60,
            status: "Solving",
            when: "Today " + new Date().toTimeString().slice(0, 5),
            meetLink,
        };

        // Later: send newProblem to the backend here (POST /api/live-sessions)
        setProblems([...problems, newProblem]);
        setSentTo(learnerName(to));
        setMessage("It is now on their Live sessions page.");
    };

    const text = search.trim().toLowerCase();
    const shownProblems = [...problems].reverse().filter(
        (p) => !text || p.title.toLowerCase().includes(text) || learnerName(p.to).toLowerCase().includes(text)
    );

    return (
        <main className={styles.main}>
            <div>
                <h1 className={styles.title}>Live sessions</h1>
                <p className={styles.intro}>
                    Send a problem during a Google Meet call. The learner shares their screen and solves it live.
                </p>
            </div>

            <div className={styles.layout}>
                <form className={styles.card} onSubmit={handleSubmit}>
                    <div className={styles.cardHead}><h2>Pick a problem and send it</h2></div>

                    <div className={styles.formGrid}>
                        <div className={styles.col}>
                            <div>
                                <label className={styles.label} htmlFor="lvTo">Send to</label>
                                <select id="lvTo" className={styles.field} value={to} onChange={(e) => setTo(e.target.value)}>
                                    {CLASS_LEARNERS.map((l) => (
                                        <option key={l.id} value={l.id}>
                                            {l.name} · {l.online ? "Online" : "Offline"}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className={styles.label} htmlFor="lvQuestion">Problem</label>
                                <select id="lvQuestion" className={styles.field} value={question.id} onChange={chooseQuestion}>
                                    {concepts.map((c) => (
                                        <optgroup key={c} label={c}>
                                            {questions.filter((q) => q.concept === c).map((q) => (
                                                <option key={q.id} value={q.id}>
                                                    {q.title} · {q.difficulty}{q.custom ? " · Custom" : ""}
                                                </option>
                                            ))}
                                        </optgroup>
                                    ))}
                                </select>
                                <p className={styles.hint}>
                                    Need a new problem? Create one on the Assign homework page and it appears in this list.
                                </p>
                            </div>
                            <div className={styles.tags}>
                                <span className={styles.tag}>{question.concept}</span>
                                <span className={`${styles.tag} ${styles[question.difficulty]}`}>{question.difficulty}</span>
                                <span className={styles.tag}>{question.xp} XP</span>
                            </div>
                            <div>
                                <label className={styles.label} htmlFor="lvMins">Allocated time (minutes)</label>
                                <input id="lvMins" className={styles.field} type="number" min="1" value={mins} onChange={(e) => setMins(e.target.value)} />
                            </div>
                            <div>
                                <span className={styles.label}>Problem statement</span>
                                <p className={styles.statement}>{question.description}</p>
                            </div>
                            <div>
                                <label className={styles.label} htmlFor="lvMeet">
                                    Google Meet link <span className={styles.optional}>· optional</span>
                                </label>
                                <input id="lvMeet" className={styles.field} placeholder="Paste the meeting link" value={meetLink} onChange={(e) => setMeetLink(e.target.value)} />
                            </div>
                        </div>

                        <div className={styles.col}>
                            <div>
                                <span className={styles.label}>Starter code <span className={styles.optional}>· JavaScript</span></span>
                                <pre className={styles.codeBlock}>{question.starterCode}</pre>
                            </div>
                            <div>
                                <span className={styles.label}>Test cases</span>
                                {allTests.length === 0 ? (
                                    <p className={styles.hint}>This problem has no test cases.</p>
                                ) : (
                                    <ul className={styles.tests}>
                                        {allTests.map((t, index) => (
                                            <li key={index}>
                                                <code>{showArguments(t.input)}</code>
                                                <span className={styles.arrow}>→</span>
                                                <code>{JSON.stringify(t.expected)}</code>
                                                {t.hidden && <span className={styles.tag}>Hidden</span>}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className={styles.footer}>
                        <p className={styles.message}>
                            {sentTo && <span className={styles.success}>Sent to {sentTo}. </span>}
                            {message}
                        </p>
                        <button type="submit" className={styles.btn}>Send problem →</button>
                    </div>
                </form>

                <div className={styles.card}>
                    <div className={styles.cardHead}><h2>Sent problems</h2></div>
                    {shownProblems.length === 0 ? (
                        <p className={styles.empty}>{text ? "No problems match your search." : "No problems sent yet."}</p>
                    ) : (
                        <ul className={styles.sent}>
                            {shownProblems.map((p) => (
                                <li className={styles.sentItem} key={p.id}>
                                    <div className={styles.row}>
                                        <span className={styles.name}>{p.title}</span>
                                        <span className={`${styles.tag} ${styles[p.difficulty]}`}>{p.difficulty}</span>
                                    </div>
                                    <p className={styles.small}>To {learnerName(p.to)} · {p.when} · {p.mins} min allocated</p>
                                    {p.status === "Submitted" ? (
                                        <p className={`${styles.small} ${styles.done}`}>Submitted · {p.result}</p>
                                    ) : (
                                        <p className={styles.small}>
                                            Solving · <span className={styles.time}>{formatClock(p.left)}</span> left
                                        </p>
                                    )}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </main>
    );
};

export default MentorLiveSessions;