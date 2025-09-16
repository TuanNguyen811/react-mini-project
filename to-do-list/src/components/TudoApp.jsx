import { useState } from "react";
import Button from "./Button";
import TodoItem from "./TodoItem"; 

export default function TodoApp(){
    const [text, setText] = useState("");
    const [todos, setTodos] = useState([]);

    const makeId = () => (globalThis.crypto?.randomUUID?.() ?? String(Date.now() + Math.random()));

    const addTodo = (e) => {
        e.preventDefault();
        const trimmed = text.trim();
        if (!trimmed) return;
        setTodos((list) => [{id: makeId(), text: trimmed}, ...list]);
        setText("");
    }

    const deleteTodo = (id) => {
        setTodos((list) => list.filter(t => t.id != id));
    };

    return(
        <div className="card">
            <form className="row" onSubmit={addTodo}>
                <input 
                    className="input"
                    placeholder="ente things to do..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />
                <button type="submit" disabled={!text.trim()}>Add</button>
            </form>
            {todos.length === 0 ? (
                <p className="note">No task yet. Add a task</p>
            ) : (
                <ul className="list">
                    {todos.map(todo =>(
                        <TodoItem key={todo.id} todo={todo} onDelete={deleteTodo}></TodoItem>
                    ))}
                </ul>
            )}
        </div>
    );
}