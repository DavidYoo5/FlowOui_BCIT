// Owner: Jennie
import Form from "next/form";
import { PageHeader } from "@/components/layouts/page-header/PageHeader";
import { CustomCard } from "@/components/patterns/custom-card/CustomCard";
import { FormField } from "@/components/patterns/custom-form/FormField";
import { CustomTable } from "@/components/patterns/data-table/CustomTable";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { StatusPill } from "@/components/ui/StatusPill";
import { VISA_TYPES, visaTypeLabel } from "@/lib/visa-types";
import "@/components/patterns/case-form/CaseForm.css";

const COLUMNS = [
    { key: "invitee", header: "Client", width: "26%" },
    { key: "visa", header: "Visa type" },
    { key: "sent", header: "Sent" },
    { key: "status", header: "Status" },
    { key: "actions", header: "Actions", width: "20%" },
];

export function InvitationsTemplate({ invitations }) {
    const rows = invitations.map((invite) => ({
        id: invite.id,
        pending: invite.status.label === "Pending",
        invitee: (
            <span className="client-cell client-cell--start">
                <span className="client-cell__name">{invite.full_name}</span>
                <span className="client-cell__email">{invite.email}</span>
            </span>
        ),
        visa: visaTypeLabel(invite.visa_type),
        sent: invite.sent,
        status: (
            <StatusPill tone={invite.status.tone}>
                {invite.status.label}
            </StatusPill>
        ),
        actions:
            invite.status.label === "Accepted" ? (
                <span className="staff-page__muted">—</span>
            ) : (
                <Button href="/staff/invitations" variant="secondary" size="sm">
                    Resend
                </Button>
            ),
    }));

    return (
        <>
            <PageHeader
                title="Invitations"
                subtitle="Send a client a link to create their FlowOui account."
            />
            <div className="staff-page">
                <CustomCard title="Invite a client">
                    <p className="case-form__hint">
                        They get an email with a link to choose a password. The
                        link works for 24 hours; use Resend if it runs out.
                    </p>
                    <Form
                        action="/staff/invitations"
                        className="form case-form"
                    >
                        <div className="case-form__grid">
                            <FormField id="fullName" label="Full name">
                                <Input id="fullName" required />
                            </FormField>
                            <FormField id="email" label="Email">
                                <Input
                                    id="email"
                                    type="email"
                                    required
                                    placeholder="client@example.com"
                                />
                            </FormField>
                            <FormField id="visaType" label="Visa type">
                                <Select id="visaType" defaultValue="">
                                    <option value="">Not assigned yet</option>
                                    {VISA_TYPES.map((type) => (
                                        <option
                                            key={type.value}
                                            value={type.value}
                                        >
                                            {type.label}
                                        </option>
                                    ))}
                                </Select>
                            </FormField>
                        </div>
                        <div className="case-form__actions">
                            <Button type="submit" wide>
                                Send invitation
                            </Button>
                        </div>
                    </Form>
                </CustomCard>

                <CustomCard title="Sent invitations">
                    {/* Pending invitations are highlighted */}
                    <CustomTable
                        columns={COLUMNS}
                        rows={rows}
                        emptyMessage="No invitations sent yet"
                        highlightRow={(row) => row.pending}
                    />
                </CustomCard>
            </div>
        </>
    );
}
