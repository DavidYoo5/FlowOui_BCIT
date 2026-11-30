// This is Gurjot's Template - I will be working on the profle page 
import { PageHeader } from "@/components/layouts/page-header/PageHeader";
import "./ProfileTemplate.css";


export function ProfileTemplate({ profile, subtitle, facts, isStaff = false }) {
    return (
        <>

            <PageHeader title="My Profile" subtitle={subtitle} />
            <div className="profile-form"></div>

        </>
    );
}