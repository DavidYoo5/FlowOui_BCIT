import { cn } from "@/lib/utils";
import "./Input.css";

// Pill text field (BEM block: .input), 48px tall, fills its container.
// Red border when aria-invalid is set. Styles in Input.css.
// type="tel" brings up the number keypad on phones and asks for 10 digits.
//   variant  "field" (default) | "filter" (filter bars: soft border, smaller text)  → .input--filter
export function Input({ className, type, variant = "field", ...props }) {
    const phone =
        type === "tel"
            ? {
                  inputMode: "numeric",
                  autoComplete: "tel-national",
                  pattern: "[0-9]{10}",
              }
            : {};
    return (
        <input
            type={type}
            {...phone}
            {...props}
            className={cn(
                "input",
                variant === "filter" && "input--filter",
                className,
            )}
        />
    );
}
