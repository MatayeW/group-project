// Helpers for the mentor home page. They reuse the learner home helpers
// (formatDuration, percent, groupByConcept) so both pages count the same way.
import { groupByConcept, percent } from "./learnerHome";

// Each learner with their totals worked out: questions solved, year %, homework done, rank.
export function summariseLearners(learners, questions, homeworkIds) {
    const yearTotal = questions.length;

    return [...learners]
        .sort((a, b) => b.xp - a.xp)
        .map((learner, index) => {
            const solved = questions.filter((q) => learner.solvedIds.includes(q.id)).length;
            return {
                ...learner,
                rank: index + 1,
                solved,
                yearPercent: percent(solved, yearTotal),
                homeworkDone: homeworkIds.filter((id) => learner.solvedIds.includes(id)).length,
            };
        });
}

// Class average per concept: share of that concept's questions solved, across every learner.
export function classConceptProgress(learners, questions, order) {
    const empty = { solvedIds: [], inProgressId: null };
    return groupByConcept(questions, empty, order).map((concept) => {
        const ids = concept.questions.map((q) => q.id);
        const solved = learners.reduce(
            (sum, learner) => sum + ids.filter((id) => learner.solvedIds.includes(id)).length,
            0
        );
        return { name: concept.name, percent: percent(solved, ids.length * learners.length) };
    });
}

// One learner's progress per concept, for the detail row in the learners table.
export function learnerConceptProgress(learner, questions, order) {
    return groupByConcept(questions, learner, order).map((concept) => ({
        name: concept.name,
        completed: concept.completed,
        total: concept.total,
        percent: percent(concept.completed, concept.total),
    }));
}

export const average = (numbers) =>
    numbers.length ? numbers.reduce((sum, n) => sum + n, 0) / numbers.length : 0;
