// Owner: Jennie
import "./StatusPill.css";

export function StatusPill({ tone = "neutral", children, className = "" }) {
    return (
        <span className={`status-pill status-pill--${tone} ${className}`}>
            {children}
        </span>
    );
}
