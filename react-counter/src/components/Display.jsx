export default function Display({ label, value}){
    return (
        <div className="count">
            {label}: <strong>{value}</strong>
            
        </div>
    );
}