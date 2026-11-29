import { visaTypeLabel } from "@/lib/visa-types";
import "./ApplicationInfo.css";

// "Study permit / Application FO-2026-014", for page subtitles.
export function applicationLabel(profile) {
    const parts = [
        visaTypeLabel(profile.visa_type, "Visa type not assigned yet"),
    ];
    if (profile.application_ref)
        parts.push(`Application ${profile.application_ref}`);
    return parts.join(" / ");
}

// "Visa type: … / Due date: …" list for the overview's application info card
// (BEM block: .application-info).
export function ApplicationInfo({ profile }) {
    const rows = [
        ["Visa type", visaTypeLabel(profile.visa_type)],
        ["Due date", profile.due_date ?? "—"],
        ["Application", profile.application_ref ?? "—"],
    ];
    return (
        <dl className="application-info">
            {rows.map(([label, value]) => (
                <div key={label} className="application-info__row">
                    <dt>{label}:</dt>
                    <dd>{value}</dd>
                </div>
            ))}
        </dl>
    );
}
