import { useState } from "react";
import { CONCEPTS, LEVELS, calculateXp } from "../../hooks/useQuestionBank";
import styles from "./AssignHomework.module.css";

const STARTER = "function solve(input) {\n  // Write your solution here\n\n}";

const emptyTest = (hidden = false) => ({ input: "", output: "", hidden });

// reads text like  [3, 9, 2], 5  as the list of arguments, or returns null when it is not valid
function parseArguments(text) {
    try {
        return JSON.parse("[" + text + "]");
    } catch {
        return null;
    }
}

function parseValue(text) {
    try {
        return { value: JSON.parse(text) };
    } catch {
        return null;
    }
}

// The form that creates a custom problem. When it is valid it calls onSave(problem).
const CustomProblemForm = ({ onSave, onCancel }) => {
    const [title, setTitle] = useState("");
    const [concept, setConcept] = useState("Strings");
    const [difficulty, setDifficulty] = useState("Medium");
    const [xpText, setXpText] = useState(null); // null means "use the calculated XP"
    const [minutes, setMinutes] = useState(15);
    const [description, setDescription] = useState("");
    const [exampleInput, setExampleInput] = useState("");
    const [exampleOutput, setExampleOutput] = useState("");
    const [hint1, setHint1] = useState("");
    const [hint2, setHint2] = useState("");
    const [starter, setStarter] = useState(STARTER);
    const [tests, setTests] = useState([emptyTest(), emptyTest(), emptyTest(true)]);
    const [message, setMessage] = useState("Not saved yet.");
    const [hasError, setHasError] = useState(false);

    const xp = xpText === null ? calculateXp(difficulty, concept) : xpText;

    const fail = (text) => {
        setHasError(true);
        setMessage(text);
    };

    const changeTest = (index, key, value) => {
        setTests(tests.map((t, i) => (i === index ? { ...t, [key]: value } : t)));
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        if (!title.trim()) return fail("Give the problem a title first.");
        if (!description.trim()) return fail("Write a problem description.");

        // the function name and its parameters are read from the starter code
        const match = /function\s+([A-Za-z_$][\w$]*)\s*\(([^)]*)\)/.exec(starter);
        if (!match) return fail("The starter code needs a function, like function solve(input) { }.");
        const params = match[2].split(",").map((p) => p.trim()).filter(Boolean);

        const filledTests = tests.filter((t) => t.input.trim() || t.output.trim());
        if (filledTests.length === 0) return fail("Add at least one test case.");

        const visibleTests = [];
        const hiddenTests = [];
        for (let i = 0; i < filledTests.length; i++) {
            const args = parseArguments(filledTests[i].input);
            const expected = parseValue(filledTests[i].output);
            if (!Array.isArray(args) || !expected) {
                return fail(
                    `Test case ${i + 1}: write the input and output as JSON, like "hello" or [1, 2, 3]. Separate several arguments with commas.`
                );
            }
            const test = { input: args, expected: expected.value };
            if (filledTests[i].hidden) hiddenTests.push(test);
            else visibleTests.push(test);
        }
        if (visibleTests.length === 0) return fail("Leave at least one test case visible to learners.");

        onSave({
            title: title.trim(),
            concept,
            difficulty,
            description: description.trim(),
            functionName: match[1],
            params,
            starterCode: starter,
            examples: exampleInput.trim()
                ? [{ input: exampleInput.trim(), output: exampleOutput.trim(), explanation: "" }]
                : [],
            constraints: [],
            hint: [hint1.trim(), hint2.trim()].filter(Boolean).join(" "),
            visibleTests,
            hiddenTests,
            xp: Number(xp) || 0,
            minutes: Math.max(1, Number(minutes) || 15),
        });
    };

    return (
        <form className={`${styles.card} ${styles.customCard}`} onSubmit={handleSubmit}>
            <div className={styles.cardHead}>
                <h2>Create a custom problem</h2>
                <p className={styles.sub}>Write your own problem. It joins the challenge list below, ready to assign.</p>
            </div>

            <div className={styles.formGrid}>
                <div className={styles.col}>
                    <div>
                        <label className={styles.label} htmlFor="cpTitle">Title</label>
                        <input id="cpTitle" className={styles.field} value={title} onChange={(e) => setTitle(e.target.value)} />
                    </div>
                    <div className={styles.two}>
                        <div>
                            <label className={styles.label} htmlFor="cpConcept">Concept</label>
                            <select id="cpConcept" className={styles.field} value={concept} onChange={(e) => setConcept(e.target.value)}>
                                {CONCEPTS.map((c) => <option key={c}>{c}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className={styles.label} htmlFor="cpLevel">Difficulty</label>
                            <select id="cpLevel" className={styles.field} value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
                                {LEVELS.map((l) => <option key={l}>{l}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className={styles.label} htmlFor="cpXp">XP reward</label>
                            <input id="cpXp" className={styles.field} type="number" min="0" step="5" value={xp} onChange={(e) => setXpText(e.target.value)} />
                        </div>
                        <div>
                            <label className={styles.label} htmlFor="cpTime">Suggested time (minutes)</label>
                            <input id="cpTime" className={styles.field} type="number" min="1" value={minutes} onChange={(e) => setMinutes(e.target.value)} />
                        </div>
                    </div>
                    <div>
                        <label className={styles.label} htmlFor="cpDesc">Problem description</label>
                        <textarea id="cpDesc" className={styles.field} rows="4" value={description} onChange={(e) => setDescription(e.target.value)} />
                    </div>
                    <div>
                        <span className={styles.label}>Example shown to learners <span className={styles.optional}>· optional</span></span>
                        <div className={styles.two}>
                            <input className={`${styles.field} ${styles.code}`} aria-label="Example input" placeholder='sentence = "hi there"' value={exampleInput} onChange={(e) => setExampleInput(e.target.value)} />
                            <input className={`${styles.field} ${styles.code}`} aria-label="Example output" placeholder='"there hi"' value={exampleOutput} onChange={(e) => setExampleOutput(e.target.value)} />
                        </div>
                    </div>
                    <div>
                        <span className={styles.label}>Hints</span>
                        <div className={styles.stack}>
                            <input className={styles.field} aria-label="Hint 1" value={hint1} onChange={(e) => setHint1(e.target.value)} />
                            <input className={styles.field} aria-label="Hint 2" placeholder="Add another hint" value={hint2} onChange={(e) => setHint2(e.target.value)} />
                        </div>
                    </div>
                </div>

                <div className={styles.col}>
                    <div>
                        <label className={styles.label} htmlFor="cpStarter">
                            Starter code <span className={styles.optional}>· JavaScript</span>
                        </label>
                        <textarea id="cpStarter" className={`${styles.field} ${styles.code}`} rows="7" spellCheck="false" value={starter} onChange={(e) => setStarter(e.target.value)} />
                    </div>
                    <div>
                        <span className={styles.label}>Test cases</span>
                        <div className={styles.testHead}><span>Input</span><span>Expected output</span><span>Hidden</span><span></span></div>
                        <div className={styles.stack}>
                            {tests.map((t, index) => (
                                <div className={styles.testRow} key={index}>
                                    <input className={`${styles.field} ${styles.code}`} aria-label="Input" placeholder='"level up"' value={t.input} onChange={(e) => changeTest(index, "input", e.target.value)} />
                                    <input className={`${styles.field} ${styles.code}`} aria-label="Expected output" placeholder='"up level"' value={t.output} onChange={(e) => changeTest(index, "output", e.target.value)} />
                                    <input type="checkbox" className={styles.check} aria-label="Hidden test" checked={t.hidden} onChange={(e) => changeTest(index, "hidden", e.target.checked)} />
                                    <button type="button" className={styles.remove} aria-label="Remove test case" onClick={() => setTests(tests.filter((x, i) => i !== index))}>×</button>
                                </div>
                            ))}
                        </div>
                        <button type="button" className={styles.linkBtn} onClick={() => setTests([...tests, emptyTest()])}>+ Add test case</button>
                        <p className={styles.sub}>Hidden tests run on Submit but learners cannot see their input.</p>
                    </div>
                </div>
            </div>

            <div className={styles.footer}>
                <p className={hasError ? styles.error : styles.message} role="status">{message}</p>
                <div className={styles.buttons}>
                    <button type="button" className={styles.btnText} onClick={onCancel}>Cancel</button>
                    <button type="submit" className={styles.btn}>Add to challenge list →</button>
                </div>
            </div>
        </form>
    );
};

export default CustomProblemForm;