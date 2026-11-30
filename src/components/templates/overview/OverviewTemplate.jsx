// Owner: David
import "./OverviewTemplate.css";
import { PageHeader } from "@/components/layouts/page-header/PageHeader";
import {
    ApplicationInfo,
    applicationLabel,
} from "@/components/patterns/application-info/ApplicationInfo";
import { Memo } from "@/components/patterns/memo/Memo";
import { ProgressCard } from "@/components/patterns/progress-card/ProgressCard";
import { FileText, ListChecks, Megaphone } from "lucide-react";
import { CustomCard } from "@/components/patterns/custom-card/CustomCard";
import { JourneyStepper } from "@/components/patterns/journey-stepper/JourneyStepper";
import { CustomList } from "@/components/patterns/data-list/CustomList";
import { Notice } from "@/components/patterns/notice-status/Notice";
import { UnreadDot } from "@/components/ui/UnreadDot";

export function OverviewTemplate({
    profile,
    intake,
    checklist,
    journeyStep,
    notifications,
    memo,
}) {
    const JOURNEY_STEPS = [
        "Onboarding",
        "Intake",
        "Documents",
        "Validation",
        "Applying",
    ];

    const anyUnread = notifications.some((notice) => notice.unread);

    return (
        <>
            <PageHeader
                title={`Welcome back, ${profile.full_name.split(" ")[0]}`}
                subtitle={applicationLabel(profile)}
            />

            <div className="client-overview">
                <Memo
                    title="From FlowOui"
                    robot
                    avatarAlt="FlowOui"
                    {...memo}
                />
                <ProgressCard
                    icon={<FileText />}
                    tone="lime"
                    title="Client Intake"
                    href="/client/intake"
                    {...intake}
                />
                <ProgressCard
                    icon={<ListChecks />}
                    tone="sky"
                    title="Document checklist"
                    href="/client/checklist"
                    {...checklist}
                />
                <div className="client-overview__columns">
                    <div className="client-overview__column">
                        <CustomCard title="Your application journey">
                            <div className="client-overview__journey">
                                <JourneyStepper
                                    steps={JOURNEY_STEPS}
                                    currentStep={journeyStep}
                                />
                            </div>
                        </CustomCard>
                        <CustomCard
                            title="Your application info"
                            className="client-overview__info-card"
                        >
                            <ApplicationInfo profile={profile} />
                        </CustomCard>
                    </div>
                    <CustomCard
                        title={
                            <>
                                Latest Notifications
                                {anyUnread && (
                                    <UnreadDot label="You have unread notifications" />
                                )}
                            </>
                        }
                        icon={<Megaphone />}
                        borderless
                    >
                        <CustomList
                            items={notifications}
                            emptyMessage="No notifications yet."
                            renderItem={(notice) => (
                                // Unread rows are blue ("info"), read ones lime ("success")
                                <Notice
                                    {...notice}
                                    variant={notice.unread ? "info" : "success"}
                                />
                            )}
                        />
                    </CustomCard>
                </div>
            </div>
        </>
    );
}
