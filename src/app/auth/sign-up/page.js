import { AuthTemplate } from "@/components/templates/auth/AuthTemplate";

// URL: /auth/sign-up
export const metadata = { title: "Create an account · FlowOui" };

export default function SignUpPage() {
    return (
        <AuthTemplate
            heroTitle="Your next step is clear"
            heroBody="See where your application stands and what needs your attention"
            title="Create your account"
            fields={[
                {
                    id: "fullName",
                    label: "Full name",
                    autoComplete: "name",
                },
                {
                    id: "email",
                    label: "Email",
                    type: "email",
                    autoComplete: "email",
                    placeholder: "name@example.com",
                },
                {
                    id: "password",
                    label: "Password",
                    type: "password",
                    autoComplete: "new-password",
                },
            ]}
            submitLabel="Create account"
            action="/client"
            footer={{
                text: "Already have an account?",
                label: "Sign in",
                href: "/auth/sign-in",
            }}
        />
    );
}
