// Owner: Gurjot
import { ProfileTemplate } from "@/components/templates/profile/ProfileTemplate";
import { staffMember } from "@/data/sample-data";

// URL: /staff/profile. The same template as the client's profile, with staff details.
export const metadata = { title: "My Profile · FlowOui Staff" };

export default function StaffProfilePage() {
    return (
        <ProfileTemplate
            profile={staffMember}
            subtitle="Update your name, contact details and password."
            isStaff
        />
    );
}
