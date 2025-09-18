import { useEffect, useRef, useState } from "react";

export default function TodoItem({ todo, index, lastIndex, onToggle, onDelete, onEdit, onMove }) {
    const [editing, setEditing] = useState(false);
    const [draft, setDraft] = useState(todo.text);
    const inputRef = useRef(null);

    useEffect(() => {
        if (editing) inputRef.current?.focus();
    }, [editing]);

    const startEdit = () => {
        setDraft(todo.text);
        setEditing(true);
    }

    const cancelEdit = () => {
        setEditing(false);
        setDraft(todo.text);
    }

    const commitEdit = () => {
        const trimmed = draft.trim();
        if (trimmed && trimmed != todo.text) {
            onEdit(todo.id, trimmed);
        }
        setEditing(false);
    }

    const onKeyDown = (e) => {
        if (e.key === "Enter") commitEdit();
        if (e.key === "Escape") cancelEdit();
    }

    return (
        <li className="todo" onDoubleClick={startEdit}>
            <label className="todo-left">
                <input
                    type="checkbox"
                    checked={todo.done}
                    onChange={() => onToggle(todo.id)}
                />
                {editing ? (
                    <input
                        ref={inputRef}
                        className="input inline"
                        value={draft}
                        onChange={(e) => setDraft(e.target.value)}
                        onBlur={commitEdit}
                        onKeyDown={onkeydown}
                    />
                ) : (
                    <span className={todo.done ? "done" : ""}>
                        {todo.text}
                    </span>
                )}
            </label>

            <div className="row" style={{gap: 6, marginLeft: "auto"}}>
                <button
                    className="chip"
                    onClick={() => onMove(todo.id, -1)}
                    disabled={index === 0}
                    title="Move up"
                >▲</button>
                <button
                    className="chip"
                    onClick={() => onMove(todo.id, 1)}
                    disabled={index === lastIndex}
                    title="Move down"
                >▼</button>
            </div>
            <button className="link" onClick={() => onDelete(todo.id)}>Delete</button>
        </li>
    );
}