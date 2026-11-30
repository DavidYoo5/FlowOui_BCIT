import { MailPlus } from "lucide-react";
import { PageHeader } from "@/components/layouts/page-header/PageHeader";
import { Button } from "@/components/ui/Button";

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
        </>
    );
}
