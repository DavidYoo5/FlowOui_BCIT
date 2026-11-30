// Owner: David
import { OverviewTemplate } from "@/components/templates/overview/OverviewTemplate";
import {
    client,
    clientFeed,
    completedSteps,
    getChecklist,
} from "@/data/sample-data";
import { getChecklistSummary } from "@/lib/checklist";
import { getIntakeProgress, getNextStep } from "@/lib/intake";

/*
 * URL: /client. A page.js file only gathers the data and hands it to its template.
 * The data comes from data/sample-data.js (there's no database).
 */
export const metadata = { title: "Overview · FlowOui" };

export default function ClientOverviewPage() {
    const intake = getIntakeProgress(completedSteps);
    const documents = getChecklistSummary(getChecklist());
    const next = getNextStep(completedSteps);

    return (
        <OverviewTemplate
            profile={client}
            memo={{
                message: `Your answers so far are saved. Next up: ${next.title}.`,
                href: `/client/intake/${next.id}`,
                linkLabel: "Continue my intake",
            }}
            intake={{
                status: "in_progress",
                summary: `${intake.completeCategories} of ${intake.totalCategories} sections completed`,
            }}
            checklist={{ status: documents.status, summary: documents.summary }}
            journeyStep={2}
            notifications={clientFeed.slice(0, 3).map((item) => ({
                id: item.id,
                title:
                    item.kind === "memo" ? `Memo: ${item.subject}` : item.title,
                message:
                    item.kind === "memo"
                        ? item.messages.at(-1).body
                        : item.detail,
                time: item.time,
                unread: item.unread,
                href: item.kind === "memo" ? "/client/updates" : item.href,
            }))}
        />
    );
}
