// Owner: Hye

import { MailPlus } from "lucide-react";
import { PageHeader } from "@/components/layouts/page-header/PageHeader";
import { ClientTable } from "@/components/patterns/client-table/ClientTable";

import { FilterBar } from "@/components/patterns/filter-bar/FilterBar";
import { Button } from "@/components/ui/Button";
import { TextLink } from "@/components/ui/TextLink";
import { VISA_TYPES } from "@/lib/visa-types";

// ClientsTemplate: All clients, the staff list of every client (uses .staff-page from staff.css)
// Props
// clients  the clients to show (already filtered by the page)
// total    how many clients there are before filtering
//  search   what's typed in the search box
//  visa     the chosen visa type filter ("" = all)

const VISA_OPTIONS = [
    { value: "", label: "All visa types" },
    ...VISA_TYPES,
    { value: "none", label: "No visa type yet" },
];

const plural = (count) => `${count} ${count === 1 ? "client" : "clients"}`;

export function ClientsTemplate({ clients, total, search, visa }) {
    const filtered = Boolean(search || visa);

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
                <p className="staff-page__muted">
                    {filtered ? (
                        <>
                            Showing {clients.length} of {plural(total)}.{" "}
                            <TextLink href="/staff/clients" size="sm">
                                Clear filters
                            </TextLink>
                        </>
                    ) : (
                        `${plural(total)}. Highlighted rows don't have a visa type yet.`
                    )}
                </p>
                <ClientTable
                    clients={clients}
                    emptyMessage={
                        filtered
                            ? "No clients match these filters."
                            : "No clients yet."
                    }
                />
            </div>
        </>
    );
}
