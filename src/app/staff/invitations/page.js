// Owner: Jennie
import { InvitationsTemplate } from "@/components/templates/invitations/InvitationsTemplate";
import { invitations } from "@/data/sample-data";

// URL: /staff/invitations. Invite a client by email, and see every invitation sent.
export const metadata = { title: "Invitations · FlowOui Staff" };

export default function InvitationsPage() {
    return <InvitationsTemplate invitations={invitations} />;
}
