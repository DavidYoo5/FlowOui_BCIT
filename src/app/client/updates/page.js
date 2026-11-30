import { UpdatesTemplate } from "@/components/templates/updates/UpdatesTemplate";
import { clientFeed } from "@/data/sample-data";

// URL: /client/updates, or ?filter=memos | updates | action | unread
export const metadata = { title: "Updates & Memo · FlowOui" };

export default async function ClientUpdatesPage({ searchParams }) {
    const { filter } = await searchParams;
    return (
        <UpdatesTemplate
            subtitle="Your conversations and case activity, together."
            items={clientFeed}
            filter={filter}
            basePath="/client/updates"
            me="client"
        />
    );
}
