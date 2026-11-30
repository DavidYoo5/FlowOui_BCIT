import { SideNavBar } from "@/components/layouts/sidebar-nav/SideNavBar";
import { cn } from "@/lib/utils";
import "./AppShell.css";

// Shared shell for signed-in areas (BEM block: .app-shell): sidebar on the left, page content in <main>.
// Capped at the 1440px Figma frame and centred; stacks vertically below 1024px.
//   role    "client" | "staff": which sidebar links to show
//   user    { name, avatarUrl, detail } for the bottom of the sidebar
//   unread  red dot on Updates & Memo
export function AppShell({ role, user, unread, children, className }) {
    return (
        <div className={cn("app-shell", className)}>
            <SideNavBar role={role} user={user} unread={unread} />
            <main className="app-shell__main">{children}</main>
        </div>
    );
}
