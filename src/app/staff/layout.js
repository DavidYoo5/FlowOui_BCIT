import { AppShell } from "@/components/layouts/app-shell/AppShell";
import { staffMember } from "@/data/sample-data";
import "./staff.css";

// Every /staff page sits inside the staff sidebar.
export default function StaffLayout({ children }) {
    return (
        <AppShell
            role="staff"
            unread
            user={{
                name: staffMember.full_name,
                avatarUrl: staffMember.avatar_url,
                detail: staffMember.job_title,
            }}
        >
            {children}
        </AppShell>
    );
}
