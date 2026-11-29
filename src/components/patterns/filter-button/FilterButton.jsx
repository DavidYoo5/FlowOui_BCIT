import Link from "next/link";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import "./FilterButton.css";

// Filter pill (BEM block: .filter-button). Use several in a row, one per filter.
// It's a link to the same page with the filter in the URL (e.g. ?tab=mine), so the page
// reads the filter from the URL and no state is needed.
// Active (.filter-button--active): primary outline with a check; inactive: grey outline.
// count shows as "Label (3)".
export function FilterButton({
    label,
    count,
    active = false,
    href,
    className,
}) {
    return (
        <Link
            href={href}
            scroll={false}
            aria-current={active ? "page" : undefined}
            className={cn(
                "filter-button",
                active && "filter-button--active",
                className,
            )}
        >
            {active && (
                <Check
                    className="filter-button__check"
                    strokeWidth={3}
                    aria-hidden
                />
            )}
            {label}
            {count != null && <span>({count})</span>}
        </Link>
    );
}
