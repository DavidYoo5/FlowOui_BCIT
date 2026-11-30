import { MailPlus } from "lucide-react";
import { PageHeader } from "@/components/layouts/page-header/PageHeader";
import { FilterBar } from "@/components/patterns/filter-bar/FilterBar";
import { Button } from "@/components/ui/Button";
import { VISA_TYPES } from "@/lib/visa-types";

const VISA_OPTIONS = [
    { value: "", label: "All visa types" },
    ...VISA_TYPES,
    { value: "none", label: "No visa type yet" },
];

export function ClientsTemplate({ clients, total, search, visa }) {
    return (
        <>
            <PageHeader
                title="All clients"
                subtitle="Open a client to assign their visa type and follow their progress."
                actions={
                    <Button href="/staff/invitations">
                        <MailPlus aria-hidden />
                        Invite client
                    </Button>
                }
            />
            <div className="staff-page">
                <FilterBar
                    action="/staff/clients"
                    search={{
                        value: search,
                        label: "Search by client name, email or application number",
                        placeholder: "Search client name or application ID",
                    }}
                    filters={[
                        {
                            name: "visa",
                            label: "Visa type",
                            value: visa,
                            options: VISA_OPTIONS,
                        },
                    ]}
                />
            </div>
        </>
    );
}
