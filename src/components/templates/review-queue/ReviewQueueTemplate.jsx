// Owner: Alice
import { ClipboardCheck, FileCheck, FileText } from "lucide-react";
import { PageHeader } from "@/components/layouts/page-header/PageHeader";
import { StatsCard } from "@/components/patterns/stats-card/StatsCard";
import "@/components/patterns/review/Review.css";

export function ReviewQueueTemplate({ counts }) {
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
            </div>
        </>
    );
}
