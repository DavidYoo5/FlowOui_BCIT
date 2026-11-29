import { IntakeDashboard } from "@/components/patterns/intake-dashboard/IntakeDashboard";
import { completedSteps, intakeSavedLabel } from "@/data/sample-data";

// URL: /client/intake
export const metadata = { title: "My Intake · FlowOui" };

export default function ClientIntakePage() {
    return (
        <IntakeDashboard done={completedSteps} savedLabel={intakeSavedLabel} />
    );
}
