import { BackLink } from "@/components/layouts/back-link/BackLink";
import { PageHeader } from "@/components/layouts/page-header/PageHeader";
import { IntakeReview } from "@/components/patterns/intake-review/IntakeReview";
import { completedSteps, intakeAnswers } from "@/data/sample-data";
import "../intake-pages.css";

// URL: /client/intake/review
export const metadata = { title: "Check your answers · FlowOui" };

export default function IntakeReviewPage() {
    return (
        <div className="intake-page">
            <div className="intake-page__top">
                <BackLink href="/client/intake">My Intake</BackLink>
                <PageHeader
                    title="Check your answers"
                    subtitle="Look over each section, then confirm and send your intake to your case team."
                    className="intake-page__header"
                />
            </div>
            <IntakeReview
                answers={intakeAnswers}
                done={completedSteps}
                editable
            />
        </div>
    );
}
