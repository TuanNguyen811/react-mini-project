// Button tái sử dụng: nhận onClick & children qua props
export default function Button({ onClick, children, type = "button" }) {
  return (
    <button type={type} onClick={onClick} className="btn">
      {children}
    </button>
  );
}
