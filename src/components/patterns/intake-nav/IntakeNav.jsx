import Link from "next/link";
import { Check, ChevronDown } from "lucide-react";
import { INTAKE_CATEGORIES, INTAKE_STEPS } from "@/data/intake-steps";
import { getCategoryProgress, getCategorySteps } from "@/lib/intake";
import { cn } from "@/lib/utils";
import "./IntakeNav.css";

// The step list beside the intake form (BEM block: .intake-nav). Each section is a <details>
// that opens and closes by itself (no JavaScript); the current step's section starts open.
//   currentStepId  the step on screen
//   done           finished step ids
export function IntakeNav({ currentStepId, done, className }) {
    const currentCategory = INTAKE_STEPS.find(
        (step) => step.id === currentStepId,
    )?.category;

    return (
        <nav
            aria-label="Intake sections"
            className={cn("intake-nav", className)}
        >
            <div className="intake-nav__intro">
                <h2 className="intake-nav__title">Intake sections</h2>
                <p className="intake-nav__count">
                    {INTAKE_CATEGORIES.length} sections · {INTAKE_STEPS.length}{" "}
                    steps
                </p>
            </div>
            <ul className="intake-nav__sections">
                {INTAKE_CATEGORIES.map((category) => {
                    const progress = getCategoryProgress(category.id, done);
                    const open = category.id === currentCategory;
                    return (
                        <li key={category.id} className="intake-nav__section">
                            <details
                                open={open}
                                className="intake-nav__details"
                            >
                                <summary
                                    className={cn(
                                        "intake-nav__summary",
                                        open && "intake-nav__summary--current",
                                    )}
                                >
                                    {category.label}
                                    <span className="intake-nav__progress">
                                        {progress.done} / {progress.total}
                                        <ChevronDown
                                            className="intake-nav__chevron"
                                            aria-hidden
                                        />
                                    </span>
                                </summary>
                                <ol className="intake-nav__steps">
                                    {getCategorySteps(category.id).map(
                                        (step) => {
                                            const current =
                                                step.id === currentStepId;
                                            return (
                                                <li key={step.id}>
                                                    <Link
                                                        href={`/client/intake/${step.id}`}
                                                        aria-current={
                                                            current
                                                                ? "step"
                                                                : undefined
                                                        }
                                                        className={cn(
                                                            "intake-nav__step",
                                                            current &&
                                                                "intake-nav__step--current",
                                                        )}
                                                    >
                                                        <StepMark
                                                            complete={done.includes(
                                                                step.id,
                                                            )}
                                                            current={current}
                                                        />
                                                        {step.title}
                                                    </Link>
                                                </li>
                                            );
                                        },
                                    )}
                                </ol>
                            </details>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}

// Lime tick when done, blue dot for the current step, empty circle otherwise
function StepMark({ complete, current }) {
    if (complete) {
        return (
            <span className="intake-nav__mark intake-nav__mark--done">
                <Check strokeWidth={3} aria-label="Complete" />
            </span>
        );
    }
    return (
        <span
            className={cn(
                "intake-nav__mark",
                current && "intake-nav__mark--current",
            )}
        >
            {current && <span className="intake-nav__mark-dot" />}
        </span>
    );
}
