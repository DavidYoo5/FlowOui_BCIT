"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { UnreadDot } from "@/components/ui/UnreadDot";
import { cn } from "@/lib/utils";
import { NAV_ITEMS } from "./nav-items";
import "./SideNavBar.css";

// Is this link the page you're on? "/client" (Overview) only matches exactly; other links also
// match the pages under them, so "/client/checklist/passport" keeps Document Checklist lit.
function isActive(pathname, href) {
    const isHome = href === "/client" || href === "/staff";
    return isHome ? pathname === href : pathname.startsWith(href);
}

// Left navigation column (BEM block: .side-nav). `role` picks the item set from nav-items.js.
// `user` ({ name, avatarUrl, detail }) is shown at the bottom, linking to My Profile.
// `unread` puts a red dot on Updates & Memo.
//
// The sidebar sits in the layout, so it stays on screen while pages change. usePathname()
// gives the current URL, which is how the right link stays highlighted.
export function SideNavBar({
    role = "client",
    user,
    unread = false,
    className,
}) {
    const pathname = usePathname();
    const items = NAV_ITEMS[role];

    return (
        <aside className={cn("side-nav", className)}>
            <div className="side-nav__brand">
                <Link
                    href={`/${role}`}
                    aria-label="Go to Overview"
                    className="side-nav__logo"
                >
                    <Image
                        src="/logo.svg"
                        alt=""
                        width={118}
                        height={28}
                        priority
                    />
                </Link>
                <span className="side-nav__account">
                    {role === "staff" ? "Staff account" : "Client account"}
                </span>
            </div>

            <nav aria-label="Main">
                <ul className="side-nav__list">
                    {items.map(({ label, href, icon: Icon }) => {
                        const active = isActive(pathname, href);
                        return (
                            <li key={href}>
                                <Link
                                    href={href}
                                    aria-current={active ? "page" : undefined}
                                    className={cn(
                                        "side-nav__link",
                                        active && "side-nav__link--active",
                                    )}
                                >
                                    <Icon
                                        aria-hidden
                                        className="side-nav__icon"
                                    />
                                    <span>{label}</span>
                                    {unread && href === `/${role}/updates` && (
                                        <UnreadDot label="Unread updates or memos" />
                                    )}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            <hr className="side-nav__divider" />

            <Link href="/auth/sign-in" className="side-nav__link">
                <LogOut aria-hidden className="side-nav__icon" />
                <span>Sign Out</span>
            </Link>

            {user && (
                <Link
                    href={`/${role}/profile`}
                    className="side-nav__user"
                    aria-label={`${user.name}: My Profile`}
                >
                    <Avatar src={user.avatarUrl} name={user.name} />
                    <span className="side-nav__user-text">
                        <span className="side-nav__user-name">{user.name}</span>
                        {user.detail && (
                            <span className="side-nav__user-role">
                                {user.detail}
                            </span>
                        )}
                    </span>
                </Link>
            )}
        </aside>
    );
}
