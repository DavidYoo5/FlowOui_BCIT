//Hye's Component"
import "./PageHeader.css";

export function PageHeader({ title, subtitle }) {
    return (
        <header className="page-header">
            <div className="page-header__text">
                <h1 className="page-header__title">{title}</h1>

                <p className="page-header__subtitle">{subtitle}</p>
            </div>
        </header>
    );
}
