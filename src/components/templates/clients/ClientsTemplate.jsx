import { PageHeader } from "@/components/layouts/page-header/PageHeader";

export function ClientsTemplate({ clients, total, search, visa }) {
    return (
        <>
            <PageHeader
                title="All clients"
                subtitle="Open a client to assign their visa type and follow their progress."
            />
        </>
    );
}
