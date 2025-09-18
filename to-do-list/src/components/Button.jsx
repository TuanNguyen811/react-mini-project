export default function Button({ onClick, children, type = "button", disabled }) {
    return (
        <button type={type} onClick={onClick} disabled={disabled} className="btn">
            {children}
        </button>
    )
}