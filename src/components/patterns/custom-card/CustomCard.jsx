// Owner: David
import "./CustomCard.css";

export function CustomCard({
    title,
    children,
    borderless = false,
    className = "",
    icon,
    action,
}) {
    //This means that if the borderless prop is true, the class "card--borderless" will be
    // added to the card's class list, otherwise it will be an empty string.
    // This allows for conditional styling of the card based on the borderless prop.
    const borderClass = borderless ? "card--borderless" : "";

    //This was made since I hade to reuse this component in a few places and I wanted to make sure that the icon and title were always rendered together,
    // and that the action was always rendered after the children. This makes the component more predictable and easier to use and read for me.
    const heading = title && (
        <h2 className="card__title">
            {icon && (
                <span aria-hidden className="card__icon">
                    {icon}
                </span>
            )}
            {title}
        </h2>
    );

    return (
        <section className={`card ${borderClass} ${className}`}>
            {action ? (
                <div className="card__header">
                    {heading}
                    {action}
                </div>
            ) : (
                heading
            )}
            {children}
        </section>
    );
}
