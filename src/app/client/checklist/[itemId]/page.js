import { notFound } from "next/navigation";
import { BackLink } from "@/components/layouts/back-link/BackLink";
import { ChecklistItemDetail } from "@/components/patterns/checklist-item/ChecklistItemDetail";
import { getChecklist } from "@/data/sample-data";
import "./checklist-item-page.css";

// One checklist document, from one dynamic route: /client/checklist/[itemId]

export function generateStaticParams() {
    return getChecklist().map((item) => ({ itemId: item.id }));
}

export default async function ChecklistItemPage({ params }) {
    const { itemId } = await params;
    const item = getChecklist().find((doc) => doc.id === itemId);
    if (!item) notFound(); // unknown document → 404

    return (
        <div className="checklist-item-page">
            <BackLink href="/client/checklist">Document checklist</BackLink>
            <ChecklistItemDetail item={item} />
        </div>
    );
}
