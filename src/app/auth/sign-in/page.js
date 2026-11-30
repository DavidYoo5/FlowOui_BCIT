import { AuthTemplate } from "@/components/templates/auth/AuthTemplate";
import { TextLink } from "@/components/ui/TextLink";

// URL: /auth/sign-in (the site's address, /, comes here). Any email and password opens the
// client side; the link at the bottom opens the staff side.
export const metadata = { title: "Sign in · FlowOui" };

export default function SignInPage() {
    return (
        <AuthTemplate
            heroTitle="Your next step is clear"
            heroBody="See where your application stands and what needs your attention"
            title="Welcome back!"
            fields={[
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
                    autoComplete: "current-password",
                },
            ]}
            helpLink={{
                label: "Forgot password?",
                href: "/auth/forgot-password",
            }}
            submitLabel="Login"
            action="/client"
            footer={{
                text: "New to FlowOui?",
                label: "Create an account",
                href: "/auth/sign-up",
            }}
        >
            <p className="auth-layout__footer">
                Part of the case team?{" "}
                <TextLink href="/staff" size="sm">
                    Open the staff portal
                </TextLink>
            </p>
        </AuthTemplate>
    );
}
