import { Check } from "lucide-react";
import { CustomCard } from "@/components/patterns/custom-card/CustomCard";
import { Memo } from "@/components/patterns/memo/Memo";
import { UploadCard } from "@/components/patterns/upload-card/UploadCard";
import { Button } from "@/components/ui/Button";
import { StatusPill } from "@/components/ui/StatusPill";
import { CHECKLIST_STATUS, canUploadItem } from "@/lib/checklist";
import "./ChecklistItemDetail.css";

// One file row (BEM block: .file-card): PDF tile, name, size line, optional badge on the right.
function FileCard({ name, meta, children }) {
    return (
        <div className="file-card">
            <span className="file-card__type">PDF</span>
            <span className="file-card__text">
                <span className="file-card__name">{name}</span>
                <span className="file-card__meta">{meta}</span>
            </span>
            {children}
        </div>
    );
}

// Ticked guidance list (BEM block: .check-list).
function CheckList({ items }) {
    return (
        <ul className="check-list">
            {items.map((text) => (
                <li key={text} className="check-list__item">
                    <Check
                        className="check-list__icon"
                        strokeWidth={3}
                        aria-hidden
                    />
                    {text}
                </li>
            ))}
        </ul>
    );
}

// One checklist document (BEM block: .checklist-item): title + status, the case team's comment
// when changes are needed, then either the upload (client's turn) or the submitted file (case
// team's turn / done), with guidance cards on the right.
//   item  { label, hint, status, fileName, fileSize, staffComment, provideIntro, provideItems }
export function ChecklistItemDetail({ item }) {
    const status = CHECKLIST_STATUS[item.status];
    const canUpload = canUploadItem(item);
    const needsChanges = item.status === "changes_required";

    return (
        <div className="checklist-item">
            <header className="checklist-item__header">
                <div className="checklist-item__title-row">
                    <h1 className="checklist-item__title">{item.label}</h1>
                    <StatusPill tone={status.tone}>{status.label}</StatusPill>
                </div>
                <p className="checklist-item__hint">{item.hint}</p>
            </header>

            {needsChanges && item.staffComment && (
                <Memo
                    title={`${item.label} needs replacing`}
                    avatarAlt="Jordan Lee"
                    message={item.staffComment}
                    href="/client/updates?filter=action"
                    linkLabel="Reply in Updates & Memo"
                />
            )}

            <div className="checklist-item__layout">
                <section className="checklist-item__main">
                    {canUpload ? (
                        <>
                            {needsChanges && item.fileName && (
                                <div className="checklist-item__group">
                                    <h2 className="checklist-item__heading">
                                        Your previous submission
                                    </h2>
                                    <FileCard
                                        name={item.fileName}
                                        meta={`${item.fileSize} • Previous upload`}
                                    />
                                </div>
                            )}
                            <h2 className="checklist-item__heading">
                                Upload your document
                            </h2>
                            <UploadCard
                                accept=".pdf"
                                status="PDF · Maximum 4 MB"
                            />
                            <div className="checklist-item__actions">
                                <Button href="/client/checklist" wide>
                                    Submit document
                                </Button>
                                <Button
                                    href="/client/checklist"
                                    variant="secondary"
                                    wide
                                >
                                    Cancel
                                </Button>
                            </div>
                        </>
                    ) : (
                        <>
                            <div className="checklist-item__submitted">
                                <div className="checklist-item__submitted-text">
                                    <h2 className="checklist-item__heading">
                                        {item.status === "approved"
                                            ? "Document completed"
                                            : "Your submitted document"}
                                    </h2>
                                    <p className="checklist-item__hint">
                                        {item.status === "approved"
                                            ? "Your case team reviewed and accepted this document."
                                            : `Your ${item.label.toLowerCase()} was submitted and is waiting for review by your case team.`}
                                    </p>
                                </div>
                            </div>
                            {item.fileName && (
                                <FileCard
                                    name={item.fileName}
                                    meta={`${item.fileSize} • submitted`}
                                >
                                    <StatusPill
                                        tone={status.tone}
                                        className="file-card__badge"
                                    >
                                        {status.label}
                                    </StatusPill>
                                </FileCard>
                            )}
                            <div className="checklist-item__actions">
                                <Button href="/client/checklist" wide>
                                    Back to checklist
                                </Button>
                            </div>
                        </>
                    )}
                </section>

                <div className="checklist-item__aside">
                    {canUpload ? (
                        <>
                            <CustomCard title="What to provide">
                                <p className="checklist-item__text">
                                    {item.provideIntro}
                                </p>
                                <ul className="checklist-item__bullets">
                                    {item.provideItems.map((text) => (
                                        <li key={text}>{text}</li>
                                    ))}
                                </ul>
                            </CustomCard>
                            <CustomCard
                                title="Before uploading"
                                className="checklist-item__grow"
                            >
                                <CheckList
                                    items={[
                                        "Make sure the document is clear and readable.",
                                        "Include all pages, if applicable.",
                                        "Use an accepted file type and size.",
                                    ]}
                                />
                            </CustomCard>
                        </>
                    ) : (
                        <CustomCard
                            title="What happens next"
                            className="checklist-item__grow"
                        >
                            <CheckList
                                items={
                                    item.status === "approved"
                                        ? [
                                              "This document is complete.",
                                              "No further action is needed from you.",
                                          ]
                                        : [
                                              "Your case team will review the document.",
                                              "We will notify you if changes are needed.",
                                              "Track the status in Document Checklist.",
                                          ]
                                }
                            />
                        </CustomCard>
                    )}
                </div>
            </div>
        </div>
    );
}
