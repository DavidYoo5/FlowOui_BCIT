// Owner: Alice
import Link from "next/link";
import {
    ArrowUpRight,
    ClipboardCheck,
    FileCheck,
    FileText,
} from "lucide-react";
import { PageHeader } from "@/components/layouts/page-header/PageHeader";
import { CustomTable } from "@/components/patterns/data-table/CustomTable";
import { StatsCard } from "@/components/patterns/stats-card/StatsCard";
import { StatusPill } from "@/components/ui/StatusPill";
import { TextLink } from "@/components/ui/TextLink";
import "@/components/patterns/review/Review.css";

const COLUMNS = [
    { key: "client", header: "Client / application", width: "18%" },
    { key: "submission", header: "Submission", width: "24%" },
    { key: "when", header: "Received" },
    { key: "assigned", header: "Assigned to" },
    { key: "status", header: "Status", width: "16%" },
    { key: "action", header: "Action", width: "17%" },
];

const STATUS_TABS = [
    ["pending", "Pending review"],
    ["reviewed", "Reviewed"],
];

const TYPE_TABS = [
    ["all", "All types"],
    ["intake", "Intake"],
    ["documents", "Documents"],
];

export function ReviewQueueTemplate({ items, counts, tab, type }) {
    // Each row property matches a column key above.
    const rows = items.map((item) => ({
        id: item.id,
        client: (
            <span className="review-cell">
                <span className="review-cell__title">
                    {item.client.full_name}
                </span>
                <span className="review-cell__meta">
                    {item.client.application_ref}
                </span>
            </span>
        ),
        submission: (
            <span className="review-cell">
                <span className="review-cell__title">{item.title}</span>
                <span className="review-cell__meta">{item.subtitle}</span>
            </span>
        ),
        when: item.received,
        assigned: item.assignedTo,
        status: (
            <StatusPill tone={item.status.tone}>{item.status.label}</StatusPill>
        ),
        action: (
            <TextLink href={item.href}>
                {item.kind === "intake" ? "Review intake" : "Review document"}
                <ArrowUpRight aria-hidden />
            </TextLink>
        ),
    }));

    return (
        <>
            <PageHeader
                title="Review queue"
                subtitle="Review intake answers and documents submitted by your clients."
            />

            <div className="review-queue">
                <div className="staff-home__stats">
                    <StatsCard
                        icon={<ClipboardCheck />}
                        label="Pending review"
                        value={counts.pending}
                        hint="Waiting for a decision"
                    />
                    <StatsCard
                        icon={<FileText />}
                        label="Documents"
                        value={counts.documents}
                        hint="Uploaded files to check"
                    />
                    <StatsCard
                        icon={<FileCheck />}
                        label="Intakes"
                        value={counts.intakes}
                        hint="Submitted intake forms"
                    />
                </div>

                <div className="review-queue__tabs">
                    <nav aria-label="Review status" className="review-tabs">
                        {STATUS_TABS.map(([id, label]) => (
                            <Link
                                key={id}
                                href={`/staff/review?tab=${id}`}
                                aria-current={tab === id ? "page" : undefined}
                                className={`review-tabs__tab ${tab === id ? "review-tabs__tab--active" : ""}`}
                            >
                                {label}
                            </Link>
                        ))}
                    </nav>

                    <nav aria-label="Submission type" className="review-tabs">
                        {TYPE_TABS.map(([id, label]) => (
                            <Link
                                key={id}
                                href={`/staff/review?tab=${tab}&type=${id}`}
                                aria-current={type === id ? "page" : undefined}
                                className={`review-tabs__tab ${type === id ? "review-tabs__tab--active" : ""}`}
                            >
                                {label}
                            </Link>
                        ))}
                    </nav>
                </div>

                <div className="review-queue__table">
                    <CustomTable
                        columns={COLUMNS}
                        rows={rows}
                        emptyMessage="Nothing here right now."
                    />
                    <p className="review-queue__count">
                        {items.length}{" "}
                        {items.length === 1 ? "submission" : "submissions"} ·
                        One row per submitted item
                    </p>
                </div>

                <div className="review-queue__next">
                    <h2 className="review-queue__next-title">
                        Next action: Your review
                    </h2>
                    <p className="review-queue__next-body">
                        Completed reviews leave this list. Client requests stay
                        attached to the relevant answer or document.
                    </p>
                </div>
            </div>
        </>
    );
}
