// Owner: Alice
import "./StatsCard.css";

// hint and icon are optional, so callers can omit them.
export function StatsCard({ label, value, hint, icon }) {
    return (
        <div className="stats-card">
            <p className="stats-card__header">
                {/* Render the decorative icon when provided. aria-hidden lets screen readers skip it. */}
                {icon && (
                    <span aria-hidden className="stats-card__icon">
                        {icon}
                    </span>
                )}
                <span className="stats-card__label">{label}</span>
            </p>
            <p className="stats-card__value">{value}</p>
            {hint && <p className="stats-card__hint">{hint}</p>}
        </div>
    );
}
