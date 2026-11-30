import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layouts/page-header/PageHeader";
import { CustomCard } from "@/components/patterns/custom-card/CustomCard";
import { FormField } from "@/components/patterns/custom-form/FormField";
import { Button } from "@/components/ui/Button";
import { StatusPill } from "@/components/ui/StatusPill";
import { Textarea } from "@/components/ui/Textarea";
import { clients, reviewQueue } from "@/data/sample-data";
import "@/components/patterns/review/Review.css";
import "@/components/patterns/memo/MemoDialog.css";

// URL: /staff/review/document/[documentId], one page per uploaded document in the queue

const documents = reviewQueue.filter((item) => item.kind === "document");

export function generateStaticParams() {
    return documents.map((item) => ({ documentId: item.id }));
}

export default async function DocumentReviewPage({ params }) {
    const { documentId } = await params;
    const item = documents.find((doc) => doc.id === documentId);
    if (!item) notFound();
    const client = clients.find((c) => c.id === item.clientId);

    return (
        <>
            <PageHeader
                eyebrow={
                    <>
                        <Link href="/staff/review" className="review-crumb">
                            Review queue
                        </Link>{" "}
                        / {client.full_name} · {client.application_ref}
                    </>
                }
                title={`Review ${item.title.toLowerCase()}`}
                subtitle={`${item.fileName} · Uploaded ${item.received} · ${item.assignedTo}`}
            />

            <div className="review-page review-page--wide">
                <CustomCard className="review-page__preview">
                    <div>
                        <h2 className="card__title">Upload · v1</h2>
                        <StatusPill tone="outline">
                            Awaiting your review
                        </StatusPill>
                    </div>
                    {/* The full app shows the PDF here. Sample uploads have no real file. */}
                    <p className="review-preview review-preview--missing">
                        {item.fileName}: sample upload, so there&apos;s no file
                        to show.
                    </p>
                    <p className="review-page__muted">
                        Check the original file before approving.
                    </p>
                </CustomCard>
                <div className="review-page__side">
                    <CustomCard className="review-page__guide">
                        <div>
                            <h2 className="card__title">{item.title}</h2>
                            <p className="review-page__muted">
                                What the client was asked for
                            </p>
                        </div>
                        <div>
                            <p className="review-tip__title">
                                Check this version
                            </p>
                            <ul className="review-list">
                                {item.checks.map((line) => (
                                    <li key={line}>{line}</li>
                                ))}
                            </ul>
                        </div>
                    </CustomCard>
                </div>
            </div>

            <div className="review-actions">
                <Button href="/staff/review" variant="secondary">
                    Back to queue
                </Button>
                <div className="review-actions__group">
                    {/* Opens the "Request changes" window below (browser popover, no JavaScript) */}
                    <Button variant="secondary" popoverTarget="request-changes">
                        Request changes
                    </Button>
                    <Button href="/staff/review">
                        Approve {item.title.toLowerCase()}
                    </Button>
                </div>
            </div>

            <dialog id="request-changes" popover="auto" className="memo-dialog">
                <form className="memo-dialog__form">
                    <div className="memo-dialog__header">
                        <h2 className="memo-dialog__title">Request changes</h2>
                    </div>
                    <FormField
                        id="note"
                        label="What needs changing? The client sees this."
                    >
                        <Textarea
                            id="note"
                            rows={4}
                            placeholder="e.g. Please upload a sharper colour scan."
                        />
                    </FormField>
                    <div className="memo-dialog__actions">
                        <Button
                            variant="secondary"
                            popoverTarget="request-changes"
                            popoverTargetAction="hide"
                        >
                            Cancel
                        </Button>
                        <Button href="/staff/review" wide>
                            Send to client
                        </Button>
                    </div>
                </form>
            </dialog>
        </>
    );
}
