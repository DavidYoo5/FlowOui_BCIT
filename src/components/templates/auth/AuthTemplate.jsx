import Form from "next/form";
import { AuthLayout } from "@/components/layouts/auth-layout/AuthLayout";
import { FormField } from "@/components/patterns/custom-form/FormField";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { TextLink } from "@/components/ui/TextLink";
import "@/components/patterns/custom-form/CustomForm.css";

/*
 * AuthTemplate: every sign-in screen (sign in, sign up, forgot password, reset password,
 * accept invite). The image and message sit on the left, the form on the right.
 * Owner: shared (the whole group)
 * Used by: the 5 page.js files in src/app/auth/
 *
 * Props
 *   heroTitle, heroBody  the big message on the image
 *   title                the form's heading, e.g. "Welcome back!"
 *   intro                optional line under the heading
 *   fields               the form's fields: [{ id, label, type, autoComplete, placeholder }]
 *   submitLabel          the button text, e.g. "Login"
 *   action               where the form goes when submitted, e.g. "/client"
 *   helpLink             optional small link above the button: { label, href }
 *   footer               optional line under the button: { text, label, href }
 *   children             optional extra content at the bottom
 */
export function AuthTemplate({
    heroTitle,
    heroBody,
    title,
    intro,
    fields,
    submitLabel,
    action,
    helpLink,
    footer,
    children,
}) {
    return (
        <AuthLayout
            heroTitle={heroTitle}
            heroBody={heroBody}
            title={title}
            intro={intro}
        >
            {/* The browser checks the `required` fields, then <Form> goes to `action` */}
            <Form action={action} className="form">
                {fields.map((field) => (
                    <FormField key={field.id} id={field.id} label={field.label}>
                        <Input
                            id={field.id}
                            type={field.type ?? "text"}
                            autoComplete={field.autoComplete}
                            placeholder={field.placeholder}
                            required
                        />
                    </FormField>
                ))}
                {helpLink && (
                    <div className="auth-layout__row">
                        <TextLink href={helpLink.href} size="sm">
                            {helpLink.label}
                        </TextLink>
                    </div>
                )}
                <Button type="submit" fullWidth>
                    {submitLabel}
                </Button>
                {footer && (
                    <p className="auth-layout__footer">
                        {footer.text}{" "}
                        <TextLink href={footer.href} size="sm">
                            {footer.label}
                        </TextLink>
                    </p>
                )}
            </Form>
            {children}
        </AuthLayout>
    );
}
