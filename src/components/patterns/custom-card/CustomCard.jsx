// Owner: David
import "./CustomCard.css";

export function CustomCard({ title, children }) {
    return (
        <div className="card">
            {title && <h2 className="card__title">{title}</h2>}
            {children}
        </div>
    );
}
