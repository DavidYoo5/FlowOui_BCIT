import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/layouts/page-header/PageHeader";
import { CustomCard } from "@/components/patterns/custom-card/CustomCard";
import { SectionRow } from "@/components/patterns/section-row/SectionRow";
import { Button } from "@/components/ui/Button";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { INTAKE_CATEGORIES } from "@/data/intake-steps";
import {
    STATUS_LABEL,
    getCategorySteps,
    getCategoryStatus,
    getIntakeProgress,
    getNextStep,
} from "@/lib/intake";
import "./IntakeDashboard.css";

// The intake home page (BEM block: .intake-dashboard): a "continue" card, overall progress,
// and every section with its status.
//   done        finished step ids
//   savedLabel  e.g. "Last saved 2 hours ago"
export function IntakeDashboard({ done, savedLabel }) {
    const progress = getIntakeProgress(done);
    const next = getNextStep(done);
    const nextCategory = INTAKE_CATEGORIES.find((c) => c.id === next.category);
    const completed = INTAKE_CATEGORIES.filter(
        (category) => getCategoryStatus(category.id, done) === "complete",
    );
    const sectionPercent = Math.round(
        (progress.completeCategories / progress.totalCategories) * 100,
    );

    return (
        <div className="intake-dashboard">
            <PageHeader
                title="Your intake"
                subtitle="Your saved answers are ready when you are."
                className="intake-dashboard__header"
            />

            <div className="intake-dashboard__top">
                <section className="intake-dashboard__hero">
                    <p className="intake-dashboard__hero-eyebrow">
                        Continue where you left off
                    </p>
                    <h2 className="intake-dashboard__hero-title">
                        Let&apos;s finish your{" "}
                        {nextCategory.label.toLowerCase()} details.
                    </h2>
                    <p className="intake-dashboard__hero-body">
                        Your {completed.map((c) => c.label).join(", ")}{" "}
                        {completed.length === 1 ? "section is" : "sections are"}{" "}
                        complete. Next, {nextCategory.label.toLowerCase()}.
                    </p>
                    <Button
                        href={`/client/intake/${next.id}`}
                        className="intake-dashboard__hero-button"
                    >
                        Continue my intake
                        <ArrowUpRight
                            className="intake-dashboard__hero-icon"
                            aria-hidden
                        />
                    </Button>
                </section>

                <CustomCard title="Your intake progress">
                    <div className="intake-dashboard__progress-label">
                        <span>
                            {progress.completeCategories} of{" "}
                            {progress.totalCategories} sections complete
                        </span>
                        <span>{sectionPercent}%</span>
                    </div>
                    <ProgressBar
                        value={sectionPercent}
                        aria-label="Intake progress"
                    />
                    <p className="intake-dashboard__saved">{savedLabel}</p>
                    <hr className="intake-dashboard__divider" />
                    <p className="intake-dashboard__note">
                        You&apos;ll have a chance to review everything before
                        submitting.
                    </p>
                </CustomCard>
            </div>

            <CustomCard title="Your sections">
                <p className="intake-dashboard__sections-hint">
                    Open any section to continue or edit
                </p>
                {/* Two columns filled top to bottom: 1–4 on the left, 5–8 on the right */}
                <div className="intake-dashboard__sections">
                    {INTAKE_CATEGORIES.map((category, index) => {
                        const status = getCategoryStatus(category.id, done);
                        const steps = getCategorySteps(category.id);
                        // Open the section at its first unfinished step
                        const resume =
                            steps.find((s) => !done.includes(s.id)) ?? steps[0];
                        const isNext = category.id === next.category;
                        return (
                            <SectionRow
                                key={category.id}
                                href={`/client/intake/${resume.id}`}
                                number={index + 1}
                                title={category.label}
                                status={
                                    isNext
                                        ? `${STATUS_LABEL[status]} · Continue here`
                                        : STATUS_LABEL[status]
                                }
                                complete={status === "complete"}
                            />
                        );
                    })}
                </div>
            </CustomCard>
        </div>
    );
}
