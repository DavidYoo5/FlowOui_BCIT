import { notFound } from "next/navigation";
import Form from "next/form";
import { ArrowUpRight } from "lucide-react";
import { BackLink } from "@/components/layouts/back-link/BackLink";
import { PageHeader } from "@/components/layouts/page-header/PageHeader";
import { CustomCard } from "@/components/patterns/custom-card/CustomCard";
import { FormField } from "@/components/patterns/custom-form/FormField";
import { CustomTable } from "@/components/patterns/data-table/CustomTable";
import { FactList } from "@/components/patterns/fact-list/FactList";
import { StepAnswers } from "@/components/patterns/intake-review/IntakeReview";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Select } from "@/components/ui/Select";
import { StatusPill } from "@/components/ui/StatusPill";
import { TextLink } from "@/components/ui/TextLink";
import { INTAKE_CATEGORIES } from "@/data/intake-steps";
import { clients, getClientFile, staffMember } from "@/data/sample-data";
import { CHECKLIST_STATUS } from "@/lib/checklist";
import { getCategoryProgress, getCategorySteps } from "@/lib/intake";
import { VISA_TYPES } from "@/lib/visa-types";
import "@/components/patterns/case-form/CaseForm.css";
import "@/components/patterns/intake-review/IntakeReview.css";

// URL: /staff/clients/[clientId], one page per client (e.g. /staff/clients/maya)

const DOCUMENT_COLUMNS = [
    { key: "label", header: "Requirement", width: "22%" },
    { key: "status", header: "Status", width: "16%" },
    { key: "review", header: "File and review" },
];

export function generateStaticParams() {
    return clients.map((client) => ({ clientId: client.id }));
}

export default async function StaffClientPage({ params }) {
    const { clientId } = await params;
    const client = clients.find((c) => c.id === clientId);
    if (!client) notFound();

    const { documents, answers, done } = getClientFile(client.id);
    const submitted = client.intakePercent === 100;

    const contact = [
        ["Email", client.email],
        ["Phone", client.phone || "—"],
        ["Country of residence", client.country || "—"],
        ["City", client.city || "—"],
        ["Application number", client.application_ref],
    ];

    const documentRows = documents.map((doc) => ({
        id: doc.id,
        toReview: doc.status === "submitted" || doc.status === "under_review",
        label: doc.label,
        status: (
            <StatusPill tone={CHECKLIST_STATUS[doc.status].tone}>
                {CHECKLIST_STATUS[doc.status].label}
            </StatusPill>
        ),
        review: doc.fileName ?? (
            <span className="staff-page__muted">Not uploaded yet</span>
        ),
    }));

    return (
        <>
            <BackLink href="/staff/clients">Clients</BackLink>
            <div className="client-person client-person--header">
                <Avatar
                    src={client.avatar_url}
                    name={client.full_name}
                    size="lg"
                />
                <PageHeader
                    className="client-person__header"
                    eyebrow={client.application_ref}
                    title={client.full_name}
                    subtitle={
                        <StatusPill tone={client.stage.tone}>
                            {client.stage.label}
                        </StatusPill>
                    }
                />
            </div>

            <div className="staff-page">
                <div className="staff-page__columns">
                    <CustomCard title="Case details">
                        <p className="case-form__hint">
                            The client sees the visa type and due date on their
                            overview, intake and profile.
                        </p>
                        <Form
                            action={`/staff/clients/${client.id}`}
                            className="form case-form"
                        >
                            <div className="case-form__grid">
                                <FormField id="visaType" label="Visa type">
                                    <Select
                                        id="visaType"
                                        defaultValue={client.visa_type ?? ""}
                                    >
                                        <option value="">
                                            Not assigned yet
                                        </option>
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
                                <FormField id="assignedTo" label="Assigned to">
                                    <Select
                                        id="assignedTo"
                                        defaultValue="jordan"
                                    >
                                        <option value="">Unassigned</option>
                                        <option value="jordan">
                                            {staffMember.full_name}
                                        </option>
                                    </Select>
                                </FormField>
                                <FormField id="dueDate" label="Due date">
                                    <Input
                                        id="dueDate"
                                        defaultValue={client.due_date ?? ""}
                                        placeholder="YYYY-MM-DD"
                                    />
                                </FormField>
                            </div>
                            <div className="case-form__actions">
                                <Button type="submit" wide>
                                    Save case details
                                </Button>
                            </div>
                        </Form>
                    </CustomCard>

                    <CustomCard
                        title="Progress"
                        action={
                            submitted && (
                                <TextLink
                                    href={`/staff/review/intake/${client.id}`}
                                    size="sm"
                                >
                                    Review intake
                                    <ArrowUpRight aria-hidden />
                                </TextLink>
                            )
                        }
                    >
                        <div>
                            <div className="staff-page__meter-label">
                                <span className="staff-page__muted">
                                    Intake
                                </span>
                                <strong>{client.intakePercent}%</strong>
                            </div>
                            <ProgressBar
                                value={client.intakePercent}
                                aria-label="Intake complete"
                            />
                        </div>
                        <p className="staff-page__muted">
                            {client.lastActivity}
                        </p>
                        <p className="staff-page__muted">
                            {client.documentsUploaded} of{" "}
                            {client.documentsTotal} documents uploaded.
                        </p>
                    </CustomCard>
                </div>

                <CustomCard title="Contact details">
                    <FactList facts={contact} />
                </CustomCard>

                <CustomCard title="Documents">
                    <CustomTable
                        columns={DOCUMENT_COLUMNS}
                        rows={documentRows}
                        emptyMessage="No documents required"
                        highlightRow={(row) => row.toReview}
                    />
                </CustomCard>

                <CustomCard title="Intake answers">
                    {/* Each section is a <details>: click its summary to open it */}
                    {INTAKE_CATEGORIES.map((category) => {
                        const progress = getCategoryProgress(category.id, done);
                        return (
                            <details key={category.id} className="staff-intake">
                                <summary className="staff-intake__summary">
                                    <span>{category.label}</span>
                                    <span className="staff-page__muted">
                                        {progress.done} of {progress.total}{" "}
                                        complete
                                    </span>
                                </summary>
                                <div className="staff-intake__steps">
                                    {getCategorySteps(category.id).map(
                                        (step) => (
                                            <section
                                                key={step.id}
                                                className="intake-review__step"
                                            >
                                                <h3 className="intake-review__step-title">
                                                    {step.title}
                                                </h3>
                                                <StepAnswers
                                                    step={step}
                                                    answer={answers[step.id]}
                                                />
                                            </section>
                                        ),
                                    )}
                                </div>
                            </details>
                        );
                    })}
                </CustomCard>
            </div>
        </>
    );
}
