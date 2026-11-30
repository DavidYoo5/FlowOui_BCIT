import Link from "next/link";
import {
    ArrowUpRight,
    BriefcaseBusiness,
    CalendarCheck,
    ClipboardCheck,
    Clock,
    FileCheck,
    MailPlus,
    Tag,
    Users,
} from "lucide-react";
import { PageHeader } from "@/components/layouts/page-header/PageHeader";
import { ClientTable } from "@/components/patterns/client-table/ClientTable";
import { CustomCard } from "@/components/patterns/custom-card/CustomCard";
import { CustomTable } from "@/components/patterns/data-table/CustomTable";
import { StatsCard } from "@/components/patterns/stats-card/StatsCard";
import { Avatar } from "@/components/ui/Avatar";
import { StatusPill } from "@/components/ui/StatusPill";
import { TextLink } from "@/components/ui/TextLink";
import {
    clients,
    invitations,
    memosAwaitingReply,
    reviewQueue,
    staffMember,
    waitingOnClients,
} from "@/data/sample-data";
import { visaTypeLabel } from "@/lib/visa-types";

// URL: /staff. The staff home page: your own work first, then the whole team's.
export const metadata = { title: "Staff Overview · FlowOui" };

const QUEUE_COLUMNS = [
    { key: "client", header: "Client" },
    { key: "needs", header: "Needs review" },
    { key: "received", header: "Received" },
    { key: "action", header: "Action" },
];

const findClient = (id) => clients.find((client) => client.id === id);
const reviewHref = (item) =>
    item.kind === "intake"
        ? `/staff/review/intake/${item.clientId}`
        : `/staff/review/document/${item.id}`;

export default function StaffOverviewPage() {
    const pending = invitations.filter(
        (invite) => invite.status.label === "Pending",
    );
    const readyForRcic = clients.filter(
        (c) => c.stage.label === "Ready for packaging",
    );

    const queueRows = reviewQueue.map((item) => ({
        id: item.id,
        client: (
            <span className="client-cell">
                <span className="staff-home__name">
                    {findClient(item.clientId).full_name}
                </span>
                <span className="client-cell__email">
                    {findClient(item.clientId).application_ref}
                </span>
            </span>
        ),
        needs: item.title,
        received: item.received,
        action: (
            <TextLink href={reviewHref(item)}>
                Review
                <ArrowUpRight aria-hidden />
            </TextLink>
        ),
    }));

    return (
        <>
            <PageHeader
                title={`Your workspace, ${staffMember.full_name.split(" ")[0]}!`}
                subtitle="Have a wonderful day today!"
            />
            <div className="staff-page">
                {/* Your own work */}
                <div className="staff-home__stats">
                    <StatsCard
                        icon={<BriefcaseBusiness />}
                        label="My active cases"
                        value={4}
                        hint="Clients assigned to you"
                    />
                    <StatsCard
                        icon={<ClipboardCheck />}
                        label="Awaiting my review"
                        value={reviewQueue.length}
                        hint="Intakes and documents from your clients"
                    />
                    <StatsCard
                        icon={<Clock />}
                        label="Waiting on clients"
                        value={waitingOnClients.length}
                        hint="Your clients who owe you changes"
                    />
                </div>

                {/* The whole team */}
                <div className="staff-home__stats staff-home__stats--team">
                    <StatsCard
                        icon={<Users />}
                        label="Clients"
                        value={clients.length}
                        hint="Everyone with a FlowOui account"
                    />
                    <StatsCard
                        icon={<FileCheck />}
                        label="Intakes submitted"
                        value={3}
                        hint="Clients who sent their intake"
                    />
                    <StatsCard
                        icon={<Tag />}
                        label="Need a visa type"
                        value={clients.filter((c) => !c.visa_type).length}
                        hint="Assign one on the client's page"
                    />
                    <StatsCard
                        icon={<MailPlus />}
                        label="Pending invitations"
                        value={pending.length}
                        hint="Invited but not signed up yet"
                    />
                </div>

                <CustomCard
                    title="My review queue"
                    action={
                        <span className="staff-page__muted">Oldest first</span>
                    }
                >
                    <CustomTable
                        columns={QUEUE_COLUMNS}
                        rows={queueRows}
                        emptyMessage="Nothing from your clients is waiting for review."
                    />
                </CustomCard>

                <div className="staff-home__panels">
                    <CustomCard
                        title="Waiting on clients"
                        icon={<Clock />}
                        className="staff-home__panel"
                    >
                        <ul className="staff-home__list">
                            {waitingOnClients.map((item) => (
                                <li key={item.id} className="staff-home__item">
                                    <span className="staff-home__name">
                                        {item.clientName}
                                    </span>
                                    <span className="staff-page__muted">
                                        {item.title} · {item.requested}
                                    </span>
                                    <TextLink href={item.href} size="sm">
                                        View request
                                        <ArrowUpRight aria-hidden />
                                    </TextLink>
                                </li>
                            ))}
                        </ul>
                    </CustomCard>
                    <CustomCard
                        title="Ready for consultant review"
                        icon={<CalendarCheck />}
                        className="staff-home__panel"
                    >
                        <ul className="staff-home__list">
                            {readyForRcic.map((client) => (
                                <li
                                    key={client.id}
                                    className="staff-home__item"
                                >
                                    <span className="staff-home__name">
                                        {client.full_name}
                                    </span>
                                    <span className="staff-page__muted">
                                        {visaTypeLabel(client.visa_type)} ·
                                        Intake and documents approved
                                    </span>
                                    <TextLink
                                        href={`/staff/clients/${client.id}`}
                                        size="sm"
                                    >
                                        Open handoff
                                        <ArrowUpRight aria-hidden />
                                    </TextLink>
                                </li>
                            ))}
                        </ul>
                    </CustomCard>
                </div>

                <CustomCard
                    title="Waiting for your reply"
                    action={
                        <TextLink href="/staff/updates?filter=action" size="sm">
                            Updates & Memo
                            <ArrowUpRight aria-hidden />
                        </TextLink>
                    }
                >
                    <ul className="staff-page__list">
                        {memosAwaitingReply.map((memo) => (
                            <li key={memo.id} className="staff-page__list-item">
                                <Link
                                    href="/staff/updates"
                                    className="client-person"
                                >
                                    <Avatar name={memo.clientName} />
                                    <span className="client-cell client-cell--start client-person__text">
                                        <span className="client-cell__name">
                                            {memo.subject}
                                        </span>
                                        <span className="client-cell__email">
                                            {memo.clientName} · {memo.day}
                                        </span>
                                    </span>
                                </Link>
                                <StatusPill tone="warning">
                                    Waiting on you
                                </StatusPill>
                            </li>
                        ))}
                    </ul>
                </CustomCard>

                <CustomCard
                    title="Newest clients"
                    action={
                        <TextLink href="/staff/clients" size="sm">
                            All clients
                            <ArrowUpRight aria-hidden />
                        </TextLink>
                    }
                >
                    <ClientTable clients={clients.slice(0, 5)} />
                </CustomCard>

                <CustomCard
                    title="Waiting to join"
                    action={
                        <TextLink href="/staff/invitations" size="sm">
                            Invitations
                            <ArrowUpRight aria-hidden />
                        </TextLink>
                    }
                >
                    <ul className="staff-page__list">
                        {pending.map((invite) => (
                            <li
                                key={invite.id}
                                className="staff-page__list-item"
                            >
                                <span className="client-cell client-cell--start">
                                    <span>{invite.full_name}</span>
                                    <span className="client-cell__email">
                                        Sent {invite.sent}
                                    </span>
                                </span>
                                <StatusPill tone="info">Pending</StatusPill>
                            </li>
                        ))}
                    </ul>
                </CustomCard>
            </div>
        </>
    );
}
