import { AuthTemplate } from "@/components/templates/auth/AuthTemplate";

// URL: /auth/reset-password (where the reset email's link goes)
export const metadata = { title: "Choose a new password · FlowOui" };

export default function ResetPasswordPage() {
    return (
        <AuthTemplate
            heroTitle="Your next step is clear"
            heroBody="See where your application stands and what needs your attention"
            title="Choose a new password"
            fields={[
                {
                    id: "password",
                    label: "New password",
                    type: "password",
                    autoComplete: "new-password",
                },
                {
                    id: "confirmPassword",
                    label: "Confirm new password",
                    type: "password",
                    autoComplete: "new-password",
                },
            ]}
            submitLabel="Save password"
            action="/auth/sign-in"
        />
    );
}
