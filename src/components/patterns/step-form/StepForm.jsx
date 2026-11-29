import Form from "next/form";
import { Info } from "lucide-react";
import { FormField } from "@/components/patterns/custom-form/FormField";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { cn } from "@/lib/utils";
import "./StepForm.css";

// One intake step as a form (BEM block: .step-form): the questions in a two-column grid,
// "Why we ask" underneath, and the buttons. Saved answers come back as defaultValue.
// "Save & continue" goes to the next step (next/form moves there without a page reload).
//   step      the step from data/intake-steps.js: { title, whyWeAsk, beCareful, gate, fields }
//   answer    saved answers for this step, by field name
//   prevHref / nextHref / exitHref  where the buttons go

const YES_NO = [
    ["yes", "Yes"],
    ["no", "No"],
];

// The right input for a field's type
function FieldControl({ field, value }) {
    const common = {
        id: field.name,
        name: field.name,
        defaultValue: value ?? "",
    };

    if (field.type === "select" || field.type === "yesNo") {
        const options =
            field.type === "yesNo"
                ? YES_NO
                : (field.options ?? []).map((option) => [option, option]);
        return (
            <Select {...common}>
                <option value="">
                    {field.type === "yesNo"
                        ? "Yes / No"
                        : (field.placeholder ?? "Select")}
                </option>
                {options.map(([optionValue, label]) => (
                    <option key={optionValue} value={optionValue}>
                        {label}
                    </option>
                ))}
            </Select>
        );
    }
    if (field.type === "textarea") {
        return <Textarea {...common} placeholder={field.placeholder} />;
    }
    if (field.type === "date" || field.type === "month") {
        return (
            <Input
                {...common}
                placeholder={field.type === "date" ? "YYYY-MM-DD" : "YYYY-MM"}
            />
        );
    }
    return (
        <Input {...common} type={field.type} placeholder={field.placeholder} />
    );
}

export function StepForm({
    step,
    answer = {},
    prevHref,
    nextHref,
    exitHref,
    className,
}) {
    // Steps with a yes/no question first ("Do you have children?") show it above the details
    const fields = step.gate
        ? [
              {
                  name: step.gate.name,
                  label: step.gate.question,
                  type: "yesNo",
              },
              ...step.fields,
          ]
        : step.fields;

    return (
        <Form action={nextHref} className={cn("step-form", className)}>
            <section className="step-form__card">
                <div className="step-form__intro">
                    <h2 className="step-form__title">{step.title}</h2>
                    <p className="step-form__hint">
                        {step.gate
                            ? "Answer the questions below."
                            : "Complete this step."}{" "}
                        Fields marked * are required when applicable.
                    </p>
                </div>

                <div className="step-form__grid">
                    {fields.map((field, index) => (
                        <FormField
                            key={field.name}
                            id={field.name}
                            label={
                                field.required
                                    ? `${field.label} *`
                                    : field.label
                            }
                            // The first question spans both columns, unless the step pairs them all
                            className={cn(
                                index === 0 &&
                                    !step.pairAll &&
                                    "step-form__field--full",
                            )}
                        >
                            <FieldControl
                                field={field}
                                value={answer[field.name]}
                            />
                        </FormField>
                    ))}
                </div>

                <aside className="step-form__why">
                    <Info className="step-form__why-icon" aria-hidden />
                    <div className="step-form__why-text">
                        <h3 className="step-form__why-title">Why we ask</h3>
                        <p>{step.whyWeAsk}</p>
                        {step.beCareful && <p>Be careful: {step.beCareful}</p>}
                    </div>
                </aside>
            </section>

            <div className="step-form__actions">
                <Button href={exitHref} variant="secondary">
                    Save &amp; exit
                </Button>
                <p className="step-form__autosave" />
                <div className="step-form__actions-group">
                    {prevHref && (
                        <Button href={prevHref} variant="secondary">
                            Previous step
                        </Button>
                    )}
                    <Button type="submit" wide>
                        Save &amp; continue
                    </Button>
                </div>
            </div>
        </Form>
    );
}
