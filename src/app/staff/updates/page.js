import { UpdatesTemplate } from "@/components/templates/updates/UpdatesTemplate";
import { staffFeed } from "@/data/sample-data";

// URL: /staff/updates. The client's Updates & Memo template, with staff data.
export const metadata = { title: "Updates & Memo · FlowOui Staff" };

export default async function StaffUpdatesPage({ searchParams }) {
    const { filter } = await searchParams;
    return (
        <UpdatesTemplate
            subtitle="1 client is waiting for your reply."
            items={staffFeed}
            filter={filter}
            basePath="/staff/updates"
            me="staff"
        />
    );
}
