import Link from "next/link";
import { ArrowUpRight, Bot, Plus } from "lucide-react";
import { PageHeader } from "@/components/layouts/page-header/PageHeader";
import { MemoBubble } from "@/components/patterns/memo/MemoBubble";
import { MemoDialog } from "@/components/patterns/memo/MemoDialog";
import { UnreadDot } from "@/components/ui/UnreadDot";
import { cn } from "@/lib/utils";
import "./UpdatesTemplate.css";

/*
 * UpdatesTemplate: Updates & Memo, conversations and case activity in one feed
 * (BEM block: .updates-feed)
 * Owner: shared (the whole group)
 * Used by: src/app/client/updates/page.js and src/app/staff/updates/page.js
 *
 * The same template serves both sides; only the props change.
 *
 * Props
 *   subtitle  the line under the title
 *   items     the feed, newest first: memos { kind: "memo", subject, related, messages, ... }
 *             and updates { kind: "update", title, detail, href, ... }
 *   filter    which tab is chosen: "all" | "memos" | "updates" | "action" | "unread" (from the URL)
 *   basePath  this page's URL, for the tab links
 *   me        whose messages show on the right: "client" | "staff"
 */
const FILTERS = [
    { id: "all", label: "All activity", matches: () => true },
    { id: "memos", label: "Memos", matches: (item) => item.kind === "memo" },
    {
        id: "updates",
        label: "Updates",
        matches: (item) => item.kind === "update",
    },
    { id: "action", label: "Action needed", matches: (item) => item.yourTurn },
    { id: "unread", label: "Unread", matches: (item) => item.unread },
];

const PRIMARY_BUTTON = "updates-feed__button updates-feed__button--primary";
const OUTLINE_BUTTON = "updates-feed__button updates-feed__button--outline";

const ABOUT_OPTIONS = ["General question", "My Intake", "Document checklist"];

// Small label above a card: "Memo", "Update", "Unread"...
function FeedTag({ children, filled, unread }) {
    return (
        <span
            className={cn(
                "updates-feed__tag",
                filled && "updates-feed__tag--filled",
                unread && "updates-feed__tag--unread",
            )}
        >
            {children}
        </span>
    );
}

// A conversation: subject, whose turn it is, the speech bubbles and the buttons
function MemoCard({ memo, me }) {
    return (
        <li
            className={cn(
                "updates-feed__item",
                memo.unread && "updates-feed__item--unread",
            )}
        >
            <div className="updates-feed__item-header">
                <div className="updates-feed__tags">
                    <FeedTag>Memo</FeedTag>
                    {memo.unread && <FeedTag unread>Unread</FeedTag>}
                    {memo.yourTurn && <FeedTag>Action needed</FeedTag>}
                </div>
                <time className="updates-feed__time">{memo.time}</time>
            </div>
            <h2 className="updates-feed__title">
                {memo.client && `${memo.client} · `}
                {memo.subject} :{" "}
                <span className="updates-feed__turn">
                    {memo.yourTurn
                        ? "Waiting for you"
                        : me === "client"
                          ? "Waiting for case team"
                          : "Waiting for client"}
                </span>
            </h2>
            <p className="updates-feed__related">{memo.related.label}</p>
            <div className="updates-feed__messages">
                {memo.messages.map((message, index) => {
                    const mine = message.from === me;
                    return (
                        <div
                            key={index}
                            className={cn(
                                "updates-feed__message",
                                mine && "updates-feed__message--mine",
                            )}
                        >
                            <MemoBubble
                                compact
                                side={mine ? "right" : "left"}
                                robot={message.from === "robot"}
                                authorName={message.author}
                                caption={mine ? "You" : message.author}
                                message={message.body}
                            />
                        </div>
                    );
                })}
            </div>
            <div className="updates-feed__actions updates-feed__actions--end">
                {memo.related.href && (
                    <Link href={memo.related.href} className={OUTLINE_BUTTON}>
                        Open
                        <ArrowUpRight
                            className="updates-feed__button-icon"
                            aria-hidden
                        />
                    </Link>
                )}
                <MemoDialog
                    id={`reply-${memo.id}`}
                    memo={memo}
                    triggerLabel="Reply"
                    triggerClassName={OUTLINE_BUTTON}
                />
            </div>
        </li>
    );
}

// A one-way note from FlowOui, with the robot avatar
function UpdateCard({ update }) {
    return (
        <li className="updates-feed__item">
            <div className="updates-feed__item-header">
                <div className="updates-feed__tags">
                    <FeedTag filled>Update</FeedTag>
                    {update.unread && <FeedTag unread>Unread</FeedTag>}
                </div>
                <time className="updates-feed__time">{update.time}</time>
            </div>
            <div className="updates-feed__update">
                <span
                    role="img"
                    aria-label="From FlowOui"
                    className="updates-feed__bot"
                >
                    <Bot aria-hidden />
                </span>
                <div className="updates-feed__update-text">
                    <h2 className="updates-feed__title">{update.title}</h2>
                    {update.detail && (
                        <p className="updates-feed__detail">{update.detail}</p>
                    )}
                </div>
            </div>
            {update.href && (
                <div className="updates-feed__actions updates-feed__actions--indented">
                    <Link href={update.href} className={OUTLINE_BUTTON}>
                        Open
                        <ArrowUpRight
                            className="updates-feed__button-icon"
                            aria-hidden
                        />
                    </Link>
                </div>
            )}
        </li>
    );
}

export function UpdatesTemplate({
    subtitle,
    items,
    filter,
    basePath,
    me = "client",
}) {
    const active = FILTERS.find((f) => f.id === filter) ?? FILTERS[0];
    const feed = items.filter(active.matches);
    const anyUnread = (matches) =>
        items.some((item) => item.unread && matches(item));

    return (
        <>
            <PageHeader title="Updates & Memo" subtitle={subtitle} />
            <div className="updates-feed">
                <div className="updates-feed__toolbar">
                    {/* The tabs are links (?filter=memos), so the page reads the tab from the URL */}
                    <nav
                        aria-label="Filter activity"
                        className="updates-feed__filters"
                    >
                        {FILTERS.map((f) => (
                            <Link
                                key={f.id}
                                href={
                                    f.id === "all"
                                        ? basePath
                                        : `${basePath}?filter=${f.id}`
                                }
                                scroll={false}
                                aria-current={
                                    f.id === active.id ? "page" : undefined
                                }
                                className={cn(
                                    "updates-feed__filter",
                                    f.id === active.id &&
                                        "updates-feed__filter--active",
                                )}
                            >
                                {f.label}
                                {f.id !== "all" &&
                                    f.id !== "action" &&
                                    anyUnread(f.matches) && (
                                        <UnreadDot
                                            label={`Unread items in ${f.label}`}
                                        />
                                    )}
                            </Link>
                        ))}
                    </nav>
                    <MemoDialog
                        id="new-memo"
                        aboutOptions={ABOUT_OPTIONS}
                        triggerLabel={
                            <>
                                <Plus
                                    className="updates-feed__button-icon"
                                    aria-hidden
                                />
                                New memo
                            </>
                        }
                        triggerClassName={PRIMARY_BUTTON}
                    />
                </div>

                <div className="updates-feed__meta">
                    <span>Latest activity</span>
                    <span>Newest first</span>
                </div>

                {feed.length === 0 ? (
                    <p className="updates-feed__empty">
                        Nothing here right now.
                    </p>
                ) : (
                    <ul className="updates-feed__list">
                        {feed.map((item) =>
                            item.kind === "memo" ? (
                                <MemoCard key={item.id} memo={item} me={me} />
                            ) : (
                                <UpdateCard key={item.id} update={item} />
                            ),
                        )}
                    </ul>
                )}
            </div>
        </>
    );
}
