// Owner: Jennie
import Form from "next/form";
import { PageHeader } from "@/components/layouts/page-header/PageHeader";
import { CustomCard } from "@/components/patterns/custom-card/CustomCard";
import { FormField } from "@/components/patterns/custom-form/FormField";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { VISA_TYPES } from "@/lib/visa-types";
import "@/components/patterns/case-form/CaseForm.css";

export function InvitationsTemplate() {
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
            </div>
        </>
    );
}
