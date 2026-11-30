import { AppShell } from "@/components/layouts/app-shell/AppShell";
import { client } from "@/data/sample-data";
import { visaTypeLabel } from "@/lib/visa-types";

// Every /client page sits inside the client sidebar.
export default function ClientLayout({ children }) {
    return (
        <AppShell
            role="client"
            unread
            user={{
                name: client.full_name,
                avatarUrl: client.avatar_url,
                detail: visaTypeLabel(client.visa_type),
            }}
        >
            {children}
        </AppShell>
    );
}
