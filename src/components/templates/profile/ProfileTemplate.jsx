// This is Gurjot's Template - I will be working on the profle page

//all imports
import { PageHeader } from "@/components/layouts/page-header/PageHeader";
import { Camera } from "lucide-react";
import { CustomCard } from "@/components/patterns/custom-card/CustomCard";
import { Avatar } from "@/components/ui/Avatar";
import Form from "next/form";
import { FormField } from "@/components/patterns/custom-form/FormField";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { COUNTRIES } from "@/data/countries";
import { FactList } from "@/components/patterns/fact-list/FactList";
import { Checkbox } from "@/components/ui/Checkbox";
import "./ProfileTemplate.css";
//all imports

export function ProfileTemplate({ profile, subtitle, facts, isStaff = false }) {
    const profileUrl = isStaff ? "/staff/profile" : "/client/profile";

    return (
        <>
            <PageHeader title="My Profile" subtitle={subtitle} />
            <div className="profile-form">
                <CustomCard title="Profile picture">
                    <div className="profile-form__picture">
                        <Avatar
                            src={profile.avatar_url}
                            name={profile.full_name}
                            size="lg"
                        />
                        <div className="profile-form__picture-text">
                            <p className="profile-form__hint profile-form__hint--flush">
                                JPG, PNG or WebP, up to 2 MB. A square photo
                                works best.
                            </p>
                            <div className="profile-form__picture-actions">
                                <label
                                    htmlFor="avatar"
                                    className="button button--secondary"
                                >
                                    <Camera aria-hidden />
                                    Upload picture
                                </label>
                                <input
                                    id="avatar"
                                    type="file"
                                    accept="image/jpeg,image/png,image/webp"
                                    className="visually-hidden"
                                />
                            </div>
                        </div>
                    </div>
                </CustomCard>
                <CustomCard title="Personal details">
                    <Form
                        action={profileUrl}
                        className="form profile-form__form"
                    >
                        <div className="profile-form__grid">
                            <FormField id="fullName" label="Full name">
                                <Input
                                    id="fullName"
                                    autoComplete="name"
                                    defaultValue={profile.full_name}
                                    required
                                />
                            </FormField>
                            <FormField id="email" label="Email">
                                <Input
                                    id="email"
                                    type="email"
                                    autoComplete="email"
                                    defaultValue={profile.email}
                                    required
                                />
                            </FormField>
                            <FormField id="phone" label="Phone">
                                <Input
                                    id="phone"
                                    type="tel"
                                    defaultValue={profile.phone}
                                    placeholder="6045550100"
                                />
                            </FormField>
                            <FormField
                                id="country"
                                label="Country of residence"
                            >
                                <Select
                                    id="country"
                                    defaultValue={profile.country}
                                >
                                    <option value="">Choose a country</option>
                                    {COUNTRIES.map((country) => (
                                        <option key={country} value={country}>
                                            {country}
                                        </option>
                                    ))}
                                </Select>
                            </FormField>
                            <FormField id="city" label="City">
                                <Input id="city" defaultValue={profile.city} />
                            </FormField>
                            {isStaff && (
                                <FormField id="jobTitle" label="Job title">
                                    <Input
                                        id="jobTitle"
                                        defaultValue={profile.job_title}
                                    />
                                </FormField>
                            )}
                        </div>
                        <div className="profile-form__actions">
                            <Button type="submit" wide>
                                Save changes
                            </Button>
                        </div>
                    </Form>
                </CustomCard>

                {facts && (
                    <CustomCard title="Your application">
                        <FactList facts={facts} />
                    </CustomCard>
                )}

                {!isStaff && (
                    <CustomCard title="Email notifications">
                        <label
                            htmlFor="emailNotifications"
                            className="profile-form__toggle"
                        >
                            <Checkbox id="emailNotifications" defaultChecked />
                            <span>
                                <span className="profile-form__toggle-label">
                                    Email me about updates
                                </span>
                                <span className="profile-form__hint profile-form__hint--flush">
                                    New memos and replies from your case team,
                                    document reviews, and when your application
                                    moves to the next step.
                                </span>
                            </span>
                        </label>
                    </CustomCard>
                )}

                <CustomCard title="Password">
                    <Form
                        action={profileUrl}
                        className="form profile-form__form"
                    >
                        <div className="profile-form__grid">
                            <FormField id="newPassword" label="New password">
                                <Input
                                    id="newPassword"
                                    type="password"
                                    autoComplete="new-password"
                                />
                            </FormField>
                            <FormField
                                id="confirmPassword"
                                label="Confirm new password"
                            >
                                <Input
                                    id="confirmPassword"
                                    type="password"
                                    autoComplete="new-password"
                                />
                            </FormField>
                        </div>
                        <div className="profile-form__actions">
                            <Button type="submit" variant="secondary">
                                Change password
                            </Button>
                        </div>
                    </Form>
                </CustomCard>
            </div>
        </>
    );
}
