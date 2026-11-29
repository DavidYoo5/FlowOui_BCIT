// Owner: Gurjot
import { ProfileTemplate } from "@/components/templates/profile/ProfileTemplate";
import { client } from "@/data/sample-data";
import { visaTypeLabel } from "@/lib/visa-types";

// URL: /client/profile
export const metadata = { title: "My Profile · FlowOui" };

export default function ClientProfilePage() {
    return (
        <ProfileTemplate
            profile={client}
            subtitle="Keep your contact details up to date so your case team can reach you."
            facts={[
                ["Application number", client.application_ref],
                ["Visa type", visaTypeLabel(client.visa_type)],
                ["Due date", client.due_date],
                ["Member since", client.member_since],
            ]}
        />
    );
}
