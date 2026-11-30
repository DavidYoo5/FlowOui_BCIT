// Small helpers for the intake screens: which steps are in a section, and how far along it is.
// `done` is the list of finished step ids (completedSteps in data/sample-data.js).
import { INTAKE_CATEGORIES, INTAKE_STEPS } from "@/data/intake-steps";

export const STATUS_LABEL = {
    not_started: "Not started",
    in_progress: "In progress",
    complete: "Complete",
};

export const getCategorySteps = (categoryId) =>
    INTAKE_STEPS.filter((step) => step.category === categoryId);

// { done: 3, total: 5 } for one section
export function getCategoryProgress(categoryId, done) {
    const steps = getCategorySteps(categoryId);
    return {
        done: steps.filter((step) => done.includes(step.id)).length,
        total: steps.length,
    };
}

// "not_started" | "in_progress" | "complete" for one section
export function getCategoryStatus(categoryId, done) {
    const progress = getCategoryProgress(categoryId, done);
    if (progress.done === 0) return "not_started";
    return progress.done === progress.total ? "complete" : "in_progress";
}

// Totals for progress bars and cards
export function getIntakeProgress(done) {
    const completeCategories = INTAKE_CATEGORIES.filter(
        (category) => getCategoryStatus(category.id, done) === "complete",
    ).length;
    return {
        completeCategories,
        totalCategories: INTAKE_CATEGORIES.length,
        doneSteps: done.length,
        totalSteps: INTAKE_STEPS.length,
        percent: Math.round((done.length / INTAKE_STEPS.length) * 100),
    };
}

// The first step that isn't finished yet
export const getNextStep = (done) =>
    INTAKE_STEPS.find((step) => !done.includes(step.id));
