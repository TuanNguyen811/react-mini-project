export default function TodoItem({ todo, onDelete }) {
    return (
        <li className="todo">
            <span>{todo.text}</span>
            <button className="link" onClick={() => onDelete(todo.id)}>Delete</button>
        </li>
    );
}