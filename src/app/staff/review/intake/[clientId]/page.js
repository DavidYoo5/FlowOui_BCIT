import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layouts/page-header/PageHeader";
import { CustomCard } from "@/components/patterns/custom-card/CustomCard";
import { StepAnswers } from "@/components/patterns/intake-review/IntakeReview";
import { Button } from "@/components/ui/Button";
import { INTAKE_CATEGORIES } from "@/data/intake-steps";
import { clients, getClientFile } from "@/data/sample-data";
import { getCategorySteps } from "@/lib/intake";
import { cn } from "@/lib/utils";
import "@/components/patterns/review/Review.css";
import "@/components/patterns/intake-review/IntakeReview.css";

// URL: /staff/review/intake/[clientId]?section=personal. One intake section at a time.

const submitted = clients.filter((client) => client.intakePercent === 100);

export function generateStaticParams() {
    return submitted.map((client) => ({ clientId: client.id }));
}

export default async function StaffIntakeReviewPage({ params, searchParams }) {
    const { clientId } = await params;
    const { section } = await searchParams;
    const client = submitted.find((c) => c.id === clientId);
    if (!client) notFound();

    const { answers } = getClientFile(client.id);
    const category =
        INTAKE_CATEGORIES.find((c) => c.id === section) ?? INTAKE_CATEGORIES[0];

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
                title="Review intake"
                subtitle={client.lastActivity}
            />

            <div className="review-page">
                <CustomCard>
                    <div>
                        <h2 className="card__title">Intake sections</h2>
                        <p className="review-page__muted">
                            0 of {INTAKE_CATEGORIES.length} sections reviewed
                        </p>
                    </div>
                    <nav
                        aria-label="Intake sections"
                        className="review-sections"
                    >
                        {INTAKE_CATEGORIES.map((c) => (
                            <Link
                                key={c.id}
                                href={`/staff/review/intake/${client.id}?section=${c.id}`}
                                aria-current={
                                    c.id === category.id ? "page" : undefined
                                }
                                className={cn(
                                    "review-sections__link",
                                    c.id === category.id &&
                                        "review-sections__link--active",
                                )}
                            >
                                <span>{c.label}</span>
                            </Link>
                        ))}
                    </nav>
                </CustomCard>

                <CustomCard title={category.label}>
                    {getCategorySteps(category.id).map((step) => (
                        <section key={step.id} className="intake-review__step">
                            <h3 className="intake-review__step-title">
                                {step.title}
                            </h3>
                            <StepAnswers
                                step={step}
                                answer={answers[step.id]}
                            />
                        </section>
                    ))}
                </CustomCard>
            </div>

            <div className="review-actions">
                <Button href="/staff/review" variant="secondary">
                    Back to queue
                </Button>
                <div className="review-actions__group">
                    <Button
                        href={`/staff/clients/${client.id}`}
                        variant="secondary"
                    >
                        Open client
                    </Button>
                    <Button href="/staff/review">
                        Mark {category.label.toLowerCase()} reviewed
                    </Button>
                </div>
            </div>
        </>
    );
}
