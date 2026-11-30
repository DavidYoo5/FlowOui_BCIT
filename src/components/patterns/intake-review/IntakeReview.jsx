import { CircleAlert, Pencil } from "lucide-react";
import { CustomCard } from "@/components/patterns/custom-card/CustomCard";
import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { TextLink } from "@/components/ui/TextLink";
import { INTAKE_CATEGORIES } from "@/data/intake-steps";
import { getCategorySteps, getIntakeProgress, getNextStep } from "@/lib/intake";
import "./IntakeReview.css";

// Every intake answer, one card per section (BEM block: .intake-review). Used by the client
// before submitting, and by staff to review a submitted intake.
//   answers   saved answers: { [stepId]: { [fieldName]: value } }
//   done      finished step ids
//   editable  client view: "Edit" links, the "steps left" banner and the declaration

// Yes/no answers are stored as "yes"/"no": show them as "Yes"/"No"
const display = (value) =>
    value === "yes" ? "Yes" : value === "no" ? "No" : value || "—";

export function StepAnswers({ step, answer = {} }) {
    const fields = step.gate
        ? [{ name: step.gate.name, label: step.gate.question }, ...step.fields]
        : step.fields;
    return (
        <dl className="intake-review__answers">
            {fields.map((field) => (
                <div key={field.name} className="intake-review__answer">
                    <dt className="intake-review__answer-label">
                        {field.label}
                    </dt>
                    <dd className="intake-review__answer-value">
                        {display(answer[field.name])}
                    </dd>
                </div>
            ))}
        </dl>
    );
}

export function IntakeReview({ answers, done, editable = false }) {
    const { doneSteps, totalSteps } = getIntakeProgress(done);
    const remaining = totalSteps - doneSteps;
    const next = getNextStep(done);

    return (
        <div className="intake-review">
            {editable && remaining > 0 && (
                <div className="intake-review__banner intake-review__banner--warning">
                    <CircleAlert
                        className="intake-review__banner-icon"
                        aria-hidden
                    />
                    <span className="intake-review__banner-text">
                        {remaining} {remaining === 1 ? "step" : "steps"} still
                        to complete before you can submit.
                    </span>
                    <TextLink href={`/client/intake/${next.id}`}>
                        Continue with {next.title}
                    </TextLink>
                </div>
            )}

            {INTAKE_CATEGORIES.map((category) => (
                <CustomCard key={category.id} title={category.label}>
                    {getCategorySteps(category.id).map((step) => (
                        <section key={step.id} className="intake-review__step">
                            <div className="intake-review__step-header">
                                <h3 className="intake-review__step-title">
                                    {step.title}
                                </h3>
                                {editable && (
                                    <TextLink
                                        href={`/client/intake/${step.id}`}
                                        size="sm"
                                    >
                                        <Pencil aria-hidden />
                                        Edit
                                        <span className="visually-hidden">
                                            {" "}
                                            {step.title}
                                        </span>
                                    </TextLink>
                                )}
                            </div>
                            <StepAnswers
                                step={step}
                                answer={answers[step.id]}
                            />
                        </section>
                    ))}
                </CustomCard>
            ))}

            {editable && (
                <form className="intake-review__declaration">
                    <h2 className="intake-review__declaration-title">
                        Declaration
                    </h2>
                    <div className="intake-review__confirm">
                        <Checkbox
                            id="declaration"
                            className="intake-review__checkbox"
                        />
                        <label
                            htmlFor="declaration"
                            className="intake-review__confirm-label"
                        >
                            I confirm that the information I have given is true,
                            complete and correct.
                        </label>
                    </div>
                    {/* Disabled until every step is done, as in the full app */}
                    <Button
                        type="submit"
                        disabled={remaining > 0}
                        wide
                        className="intake-review__submit"
                    >
                        Submit my intake
                    </Button>
                </form>
            )}
        </div>
    );
}
