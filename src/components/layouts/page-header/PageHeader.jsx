//Hye's Component"
import "./PageHeader.css";

export function PageHeader({ eyebrow, title, subtitle }) {
    return (
        <header className="page-header">
            <div className="page-header__text">
                {eyebrow && <p className="page-header__eyebrow">{eyebrow}</p>}
                <h1 className="page-header__title">{title}</h1>

                {subtitle && (
                    <p className="page-header__subtitle">{subtitle}</p>
                )}
            </div>
        </header>
    );
}
