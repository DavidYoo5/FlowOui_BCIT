import { ArrowUpRight, Check, CircleAlert } from "lucide-react";
import { PageHeader } from "@/components/layouts/page-header/PageHeader";
import { CustomTable } from "@/components/patterns/data-table/CustomTable";
import { FilterButton } from "@/components/patterns/filter-button/FilterButton";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { TextLink } from "@/components/ui/TextLink";
import {
    CHECKLIST_STATUS,
    CHECKLIST_TABS,
    canUploadItem,
    getChecklistSummary,
    isYourAction,
} from "@/lib/checklist";
import "./ChecklistTemplate.css";

/*
 * ChecklistTemplate: the client's document checklist (BEM block: .checklist-overview)
 * Owner: shared (the whole group)
 * Used by: src/app/client/checklist/page.js
 *
 * Props
 *   subtitle  the line under the title (visa type / application number)
 *   items     every document: { id, label, status, fileName }
 *   tab       which filter is chosen: "all" | "mine" | "review" | "done" (from the URL)
 */
const COLUMNS = [
    { key: "requirement", header: "Requirement", width: "31%" },
    { key: "status", header: "Status" },
    { key: "nextBy", header: "Next action by" },
    { key: "action", header: "Action" },
];

// Status with its mark: lime check when completed, alert icon when it's the client's turn.
function StatusCell({ status }) {
    return (
        <span className="checklist-overview__status">
            {status === "approved" && (
                <span className="checklist-overview__status-check">
                    <Check strokeWidth={3} aria-hidden />
                </span>
            )}
            {(status === "required" || status === "changes_required") && (
                <CircleAlert
                    className="checklist-overview__status-alert"
                    aria-hidden
                />
            )}
            {CHECKLIST_STATUS[status].label}
        </span>
    );
}

export function ChecklistTemplate({ subtitle, items, tab }) {
    const { completed, total, percent, changes, toUpload } =
        getChecklistSummary(items);
    const attention = changes + toUpload;
    const activeTab =
        CHECKLIST_TABS.find((t) => t.id === tab) ?? CHECKLIST_TABS[0];

    // One table row per document in the chosen tab
    const rows = items.filter(activeTab.matches).map((item) => ({
        id: item.id,
        yours: isYourAction(item),
        requirement: item.label,
        status: <StatusCell status={item.status} />,
        nextBy: CHECKLIST_STATUS[item.status].nextBy,
        action: (
            <TextLink href={`/client/checklist/${item.id}`}>
                {canUploadItem(item) && !item.fileName
                    ? "Upload file"
                    : "View file"}
                <ArrowUpRight aria-hidden />
            </TextLink>
        ),
    }));

    return (
        <>
            <PageHeader title="Your document checklist" subtitle={subtitle} />
            <div className="checklist-overview">
                <div className="checklist-overview__summary">
                    <section className="checklist-overview__panel">
                        <h2 className="checklist-overview__panel-title">
                            {completed} of {total} requirements completed
                        </h2>
                        <div className="checklist-overview__progress-label">
                            <span>
                                Reviewed and completed by your case team
                            </span>
                            <span className="checklist-overview__percent">
                                {percent}%
                            </span>
                        </div>
                        <ProgressBar
                            value={percent}
                            size="lg"
                            aria-label="Requirements completed"
                        />
                        <p className="checklist-overview__note">
                            Uploaded files still need review before a
                            requirement is completed.
                        </p>
                    </section>

                    <section className="checklist-overview__panel checklist-overview__panel--attention">
                        {attention > 0 && (
                            <span
                                aria-hidden
                                className="checklist-overview__dot"
                            />
                        )}
                        <h2 className="checklist-overview__panel-title">
                            {attention > 0
                                ? `${attention} ${attention === 1 ? "Document needs" : "Documents need"} your attention`
                                : "You're all caught up"}
                        </h2>
                        <p className="checklist-overview__hint">
                            {attention > 0
                                ? "Review the highlighted items below"
                                : "Nothing needs your action right now."}
                        </p>
                        {attention > 0 && (
                            <ul className="checklist-overview__attention-list">
                                {changes > 0 && (
                                    <li>
                                        {changes}{" "}
                                        {changes === 1 ? "requires" : "require"}{" "}
                                        changes
                                    </li>
                                )}
                                {toUpload > 0 && (
                                    <li>
                                        {toUpload} still{" "}
                                        {toUpload === 1 ? "needs" : "need"} to
                                        be uploaded
                                    </li>
                                )}
                            </ul>
                        )}
                    </section>
                </div>

                <nav
                    aria-label="Filter documents"
                    className="checklist-overview__filters"
                >
                    {CHECKLIST_TABS.map((t) => (
                        <FilterButton
                            key={t.id}
                            label={t.label}
                            count={items.filter(t.matches).length}
                            active={t.id === activeTab.id}
                            href={`/client/checklist?tab=${t.id}`}
                        />
                    ))}
                </nav>

                <CustomTable
                    columns={COLUMNS}
                    rows={rows}
                    emptyMessage="Nothing here."
                    highlightRow={(row) => row.yours}
                />
            </div>
        </>
    );
}
