// Owner: David
import "./OverviewTemplate.css";
import { PageHeader } from "@/components/layouts/page-header/PageHeader";
import {
    ApplicationInfo,
    applicationLabel,
} from "@/components/patterns/application-info/ApplicationInfo";

export function OverviewTemplate({
    profile,
    intake,
    checklist,
    journeyStep,
    notifications,
}) {
    return (
        <>
            <PageHeader
                title={`Welcome back, ${profile.full_name.split(" ")[0]}`}
                subtitle={applicationLabel(profile)}
            />
        </>
    );
}
