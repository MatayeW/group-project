// Helpers for the learner home page.

// 860 -> "14m 20s", 245 -> "4m 05s", 11400 -> "3h 10m"
export function formatDuration(totalSeconds) {
    const s = Math.max(0, Math.round(totalSeconds));
    const hours = Math.floor(s / 3600);
    const minutes = Math.floor((s % 3600) / 60);
    const seconds = s % 60;
    if (hours > 0) return `${hours}h ${String(minutes).padStart(2, "0")}m`;
    return `${minutes}m ${String(seconds).padStart(2, "0")}s`;
}

// whole-number percentage, safe when total is 0
export const percent = (part, total) => (total > 0 ? Math.round((part / total) * 100) : 0);

// "passed", "in-progress" or "not-started"
export function questionStatus(id, progress) {
    if (progress.solvedIds.includes(id)) return "passed";
    if (progress.inProgressId === id) return "in-progress";
    return "not-started";
}

// Group the question bank by concept, in the order given, with each question's status.
export function groupByConcept(questions, progress, order) {
    const groups = new Map(order.map((name) => [name, []]));

    questions.forEach((question) => {
        if (!groups.has(question.concept)) groups.set(question.concept, []);
        groups.get(question.concept).push({ ...question, status: questionStatus(question.id, progress) });
    });

    return [...groups.entries()]
        .filter(([, items]) => items.length > 0)
        .map(([name, items]) => ({
            name,
            questions: items,
            completed: items.filter((q) => q.status === "passed").length,
            total: items.length,
        }));
}

// where a question opens in the code environment
export const questionLink = (id) => `/code-env?question=${id}`;
