// Owner: David
import "./CustomCard.css";

export function CustomCard({
    title,
    children,
    borderless = false,
    className = "",
    icon,
}) {
    //This means that if the borderless prop is true, the class "card--borderless" will be
    // added to the card's class list, otherwise it will be an empty string.
    // This allows for conditional styling of the card based on the borderless prop.
    const borderClass = borderless ? "card--borderless" : "";

    return (
        <section className={`card ${borderClass} ${className}`}>
            {icon && <span className="card__icon">{icon}</span>}
            {title && <h2 className="card__title">{title}</h2>}
            {children}
        </section>
    );
}
