// this is Gurjot's component !! I will be working on the fact-list and the css hahaha
import "./FactList.css";


export function FactList({ facts }) {
    return (

        <dl className="fact-list">
            {facts.map(([label, value]) => (
                <div key={label}>
                    <dt className="fact-list__label">{label}</dt>
                    <dd className="fact-list__value">{value}</dd>
                </div>
            ))}
        </dl>

    );
    
}