// This is Gurjot's Template - I will be working on the profle page 
import { PageHeader } from "@/components/layouts/page-header/PageHeader";
import "./ProfileTemplate.css";
import { Camera } from "lucide-react";
import { CustomCard } from "@/components/patterns/custom-card/CustomCard";
import { Avatar } from "@/components/ui/Avatar";
import "./ProfileTemplate.css";


export function ProfileTemplate({ profile, subtitle, facts, isStaff = false }) {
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
            </div>

        </>
    );
}