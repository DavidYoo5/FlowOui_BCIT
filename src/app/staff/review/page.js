// Owner: Alice
import { ReviewQueueTemplate } from "@/components/templates/review-queue/ReviewQueueTemplate";
import { clients, reviewQueue } from "@/data/sample-data";

// URL: /staff/review. The tabs are links: ?tab=pending|reviewed and &type=all|intake|documents
export const metadata = { title: "Review queue · FlowOui Staff" };

export default async function ReviewQueuePage({ searchParams }) {
    const { tab = "pending", type = "all" } = await searchParams;

    // Keep the submissions for the chosen tabs. Nothing has been reviewed in the sample data,
    // so the Reviewed tab is empty.
    const shown = reviewQueue.filter(
        (item) =>
            tab === "pending" &&
            (type === "all" ||
                (type === "intake"
                    ? item.kind === "intake"
                    : item.kind === "document")),
    );

    // Add each submission's client and the link to its review page
    const items = shown.map((item) => ({
        ...item,
        client: clients.find((c) => c.id === item.clientId),
        href:
            item.kind === "intake"
                ? `/staff/review/intake/${item.clientId}`
                : `/staff/review/document/${item.id}`,
    }));

    return (
        <ReviewQueueTemplate
            items={items}
            counts={{
                pending: reviewQueue.length,
                documents: reviewQueue.filter(
                    (item) => item.kind === "document",
                ).length,
                intakes: reviewQueue.filter((item) => item.kind === "intake")
                    .length,
            }}
            tab={tab}
            type={type}
        />
    );
}
