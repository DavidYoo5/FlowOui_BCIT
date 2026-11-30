// Owner: Hye
import { ClientsTemplate } from "@/components/templates/clients/ClientsTemplate";
import { clients } from "@/data/sample-data";

// URL: /staff/clients, or ?q=maya&visa=study_permit to filter
export const metadata = { title: "All clients · FlowOui Staff" };

export default async function StaffClientsPage({ searchParams }) {
    const { q = "", visa = "" } = await searchParams;
    const search = q.trim().toLowerCase();

    // Keep the clients that match the search box and the visa type drop-down
    const shown = clients.filter(
        (client) =>
            (!search ||
                [client.full_name, client.email, client.application_ref].some(
                    (text) => text.toLowerCase().includes(search),
                )) &&
            (!visa ||
                (visa === "none"
                    ? !client.visa_type
                    : client.visa_type === visa)),
    );

    return (
        <ClientsTemplate
            clients={shown}
            total={clients.length}
            search={q}
            visa={visa}
        />
    );
}
