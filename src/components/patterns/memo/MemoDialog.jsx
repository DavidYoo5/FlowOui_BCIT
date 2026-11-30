import { X } from "lucide-react";
import { FormField } from "@/components/patterns/custom-form/FormField";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import "./MemoDialog.css";

// "New memo" / "Reply" window (BEM block: .memo-dialog).
// It uses the browser's built-in popover: a button with popoverTarget="<id>" opens the window
// with that id, and popoverTargetAction="hide" closes it. No JavaScript or state needed.
//   id                unique on the page
//   triggerLabel      the button text
//   triggerClassName  the button's classes
//   memo              when replying: the conversation ({ subject, related, messages })
//   aboutOptions      when writing a new memo: what it can be about
export function MemoDialog({
    id,
    triggerLabel,
    triggerClassName,
    memo,
    aboutOptions = [],
}) {
    const reply = Boolean(memo);
    const last = memo?.messages.at(-1);

    return (
        <>
            <button
                type="button"
                popoverTarget={id}
                className={triggerClassName}
            >
                {triggerLabel}
            </button>

            <dialog
                id={id}
                popover="auto"
                aria-labelledby={`${id}-title`}
                className="memo-dialog"
            >
                <form className="memo-dialog__form">
                    <div className="memo-dialog__header">
                        <h2 id={`${id}-title`} className="memo-dialog__title">
                            {reply
                                ? `Reply: ${memo.subject}`
                                : "New memo to your case team"}
                        </h2>
                        <button
                            type="button"
                            popoverTarget={id}
                            popoverTargetAction="hide"
                            aria-label="Close"
                            className="memo-dialog__close"
                        >
                            <X aria-hidden />
                        </button>
                    </div>

                    {reply ? (
                        <blockquote className="memo-dialog__quote">
                            <p className="memo-dialog__quote-meta">
                                {last.from === "client" ? "You" : last.author}{" "}
                                wrote · {memo.related.label}
                            </p>
                            {last.body}
                        </blockquote>
                    ) : (
                        <>
                            <FormField
                                id={`${id}-related`}
                                label="What is this about?"
                            >
                                <Select id={`${id}-related`} name="related">
                                    {aboutOptions.map((option) => (
                                        <option key={option}>{option}</option>
                                    ))}
                                </Select>
                            </FormField>
                            <FormField id={`${id}-subject`} label="Subject *">
                                <Input
                                    id={`${id}-subject`}
                                    name="subject"
                                    placeholder="e.g. Question about my bank letter"
                                />
                            </FormField>
                        </>
                    )}

                    <FormField
                        id={`${id}-message`}
                        label={reply ? "Your reply *" : "Message *"}
                    >
                        <Textarea
                            id={`${id}-message`}
                            name="message"
                            rows={5}
                        />
                    </FormField>

                    <div className="memo-dialog__actions">
                        <Button
                            variant="secondary"
                            popoverTarget={id}
                            popoverTargetAction="hide"
                        >
                            Cancel
                        </Button>
                        <Button
                            wide
                            popoverTarget={id}
                            popoverTargetAction="hide"
                        >
                            {reply ? "Send reply" : "Send memo"}
                        </Button>
                    </div>
                </form>
            </dialog>
        </>
    );
}
