import { ProgressBar } from "@/components/ui/ProgressBar";
import { getIntakeProgress } from "@/lib/intake";
import { cn } from "@/lib/utils";
import "./IntakeStepProgress.css";

// "9 of 25 steps ..... 36%" bar above the intake form (BEM block: .step-progress).
//   done  finished step ids
export function IntakeStepProgress({ done, className }) {
    const { doneSteps, totalSteps, percent } = getIntakeProgress(done);
    const label = `${doneSteps} of ${totalSteps} steps`;
    return (
        <div className={cn("step-progress", className)}>
            <div className="step-progress__label">
                <span>{label}</span>
                <span className="step-progress__percent">{percent}%</span>
            </div>
            <ProgressBar value={percent} aria-label={label} />
        </div>
    );
}
