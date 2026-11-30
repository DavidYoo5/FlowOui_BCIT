import { ChecklistTemplate } from "@/components/templates/checklist/ChecklistTemplate";
import { applicationLabel } from "@/components/patterns/application-info/ApplicationInfo";
import { client, getChecklist } from "@/data/sample-data";

// URL: /client/checklist, or /client/checklist?tab=mine to pick a filter
export const metadata = { title: "Document checklist · FlowOui" };

export default async function ClientChecklistPage({ searchParams }) {
    const { tab } = await searchParams;
    return (
        <ChecklistTemplate
            subtitle={applicationLabel(client)}
            items={getChecklist()}
            tab={tab}
        />
    );
}
