//Hye's Component"
import "./PageHeader.css";

// The title block at the top of every page (BEM block: .page-header).
//   title      the page's <h1>
//   subtitle   optional grey line under the title
//   eyebrow    optional small line above the title, e.g. a client's application number
//   actions    optional buttons on the right
//   className  optional extra class so a page can adjust spacing, e.g. "intake-page__header"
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
