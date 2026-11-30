//Hye's Component"
import "./PageHeader.css";

export function PageHeader({
    eyebrow,
    title,
    subtitle,
    actions,
    className = "",
}) {
    return (
        <header className={`page-header ${className}`}>
            <div className="page-header__text">
                {eyebrow && <p className="page-header__eyebrow">{eyebrow}</p>}
                <h1 className="page-header__title">{title}</h1>

                {subtitle && (
                    <p className="page-header__subtitle">{subtitle}</p>
                )}
            </div>
            {actions}
        </header>
    );
}
