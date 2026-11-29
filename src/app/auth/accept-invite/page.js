import { AuthTemplate } from "@/components/templates/auth/AuthTemplate";

// URL: /auth/accept-invite (where a staff invitation email's link goes)
export const metadata = { title: "Accept your invitation · FlowOui" };

export default function AcceptInvitePage() {
    return (
        <AuthTemplate
            heroTitle="Your case team is ready for you"
            heroBody="Choose a password to see your checklist and start your intake"
            title="Accept your invitation"
            intro="Your case manager invited you to FlowOui. Choose a password to finish setting up your account."
            fields={[
                {
                    id: "password",
                    label: "Password",
                    type: "password",
                    autoComplete: "new-password",
                },
                {
                    id: "confirmPassword",
                    label: "Confirm password",
                    type: "password",
                    autoComplete: "new-password",
                },
            ]}
            submitLabel="Set password and continue"
            action="/client"
        />
    );
}
