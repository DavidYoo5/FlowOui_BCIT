import { AuthTemplate } from "@/components/templates/auth/AuthTemplate";

// URL: /auth/forgot-password
export const metadata = { title: "Forgot password · FlowOui" };

export default function ForgotPasswordPage() {
    return (
        <AuthTemplate
            heroTitle="Your next step is clear"
            heroBody="See where your application stands and what needs your attention"
            title="Forgot your password?"
            intro="Enter your email and we'll send you a link to choose a new one."
            fields={[
                {
                    id: "email",
                    label: "Email",
                    type: "email",
                    autoComplete: "email",
                    placeholder: "name@example.com",
                },
            ]}
            submitLabel="Send reset link"
            action="/auth/reset-password"
            footer={{
                text: "Remembered it?",
                label: "Back to sign in",
                href: "/auth/sign-in",
            }}
        />
    );
}
