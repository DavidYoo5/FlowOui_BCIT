import {
    ChartColumn,
    FileText,
    ListChecks,
    History,
    MailPlus,
    User,
    Users,
} from "lucide-react";

// Nav config per role. Lives next to SideNavBar (a client component) because
// icon components can't be passed as props from a server layout.
// To add a page: add an item here and create its page.js.
export const NAV_ITEMS = {
    client: [
        { label: "Overview", href: "/client", icon: ChartColumn },
        { label: "My Intake", href: "/client/intake", icon: FileText },
        {
            label: "Document Checklist",
            href: "/client/checklist",
            icon: ListChecks,
        },
        { label: "Updates & Memo", href: "/client/updates", icon: History },
        { label: "My Profile", href: "/client/profile", icon: User },
    ],
    staff: [
        { label: "Overview", href: "/staff", icon: ChartColumn },
        { label: "All clients", href: "/staff/clients", icon: Users },
        { label: "Review queue", href: "/staff/review", icon: ListChecks },
        {
            label: "Updates & Memo",
            href: "/staff/updates",
            icon: History,
        },
        {
            label: "Invitations",
            href: "/staff/invitations",
            icon: MailPlus,
        },
        { label: "My Profile", href: "/staff/profile", icon: User },
    ],
};
