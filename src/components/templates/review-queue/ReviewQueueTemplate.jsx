// Owner: Alice
import { PageHeader } from "@/components/layouts/page-header/PageHeader";
import "@/components/patterns/review/Review.css";

export function ReviewQueueTemplate() {
    return (
        <>
            <PageHeader
                title="Review queue"
                subtitle="Review intake answers and documents submitted by your clients."
            />
            <div className="review-queue" />
        </>
    );
}
