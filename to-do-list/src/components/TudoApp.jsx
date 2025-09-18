import { useEffect, useMemo, useState } from "react";
import Button from "./Button.jsx";
import TodoItem from "./TodoItem.jsx";

const FILTERS = {
    all: (t) => true,
    active: (t) => !t.done,
    done: (t) => t.done,
};

const STOREGE_KEY = "todos_v2";
const FILTER_KEY = "todos_filter_v2";

export default function TodoApp() {

    const [todos, setTodos] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem(STOREGE_KEY)) ?? [];
        } catch { return []; }
    });
    const [filter, setFilter] = useState(() => {
        return localStorage.getItem(FILTER_KEY) ?? "all";
    })
    const [text, setText] = useState("");

    const [query, setQuery] = useState("");

    const makeId = () =>
        (globalThis.crypto?.randomUUID?.() ?? String(Date.now() + Math.random()));

    useEffect(() => {
        localStorage.setItem(STOREGE_KEY, JSON.stringify(todos));
    }, [todos]);

    useEffect(() => {
        localStorage.setItem(FILTER_KEY, filter);
    }, [filter]);

    const addTodo = (e) => {
        e.preventDefault();
        const trimmed = text.trim();
        if (!trimmed) return;
        setTodos((list) => [...list, { id: makeId(), text: trimmed, done: false }]);
        setText("");
    };

    const deleteTodo = (id) => {
        setTodos((list) => list.filter((t) => t.id !== id));
    };

    const toggleTodo = (id) => {
        setTodos((list) =>
            list.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
        );
    };

    const editTodo = (id, newText) => {
        setTodos((list) => list.map(t => (t.id === id ? { ...t, text: newText } : t)));
    }

    const clearDone = () => {
        setTodos((list) => list.filter((t) => !t.done));
    };
    const moveTode = (id, offset) => {
        setTodos((list) => {
            const idx = list.findIndex(t => t.id === id);
            if (idx < 0) return list;
            const newId = idx + offset;
            if (newId < 0 || newId >= list.length) return list;
            const copy = list.slice();
            const [item] = copy.splice(idx, 1);
            copy.splice(newId, 0, item);
            return copy;
        })

    }
    // Lọc theo filter hiện tại
    const visible = useMemo(() => {
        const byFilter = todos.filter(FILTERS[filter]);
        const q = query.trim().toLowerCase();
        if (!q) return byFilter;
        return byFilter.filter(t => t.text.toLowerCase().includes(q));
    }, [todos, filter, query]);

    const total = todos.length;
    const completed = todos.filter((t) => t.done).length;
    const active = total - completed;

    return (
        <div className="card">
            {/* Form thêm task */}
            <form className="row" onSubmit={addTodo}>
                <input
                    className="input"
                    placeholder="Enter things to do..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />
                <Button type="submit" disabled={!text.trim()}>
                    Add
                </Button>
            </form>
            <div className="row" style={{marginTop: 8}}>
                <input 
                    className="input"
                    placeholder="Tim theo tu khoa"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    />
            </div>

            {/* Filter + thống kê + Clear */}
            <div
                className="row"
                style={{ justifyContent: "space-between", marginTop: 12 }}
            >
                <div className="filters">
                    <button
                        type="button"
                        className={`chip ${filter === "all" ? "active" : ""}`}
                        onClick={() => setFilter("all")}
                    >
                        All ({total})
                    </button>
                    <button
                        type="button"
                        className={`chip ${filter === "active" ? "active" : ""}`}
                        onClick={() => setFilter("active")}
                    >
                        Active ({active})
                    </button>
                    <button
                        type="button"
                        className={`chip ${filter === "done" ? "active" : ""}`}
                        onClick={() => setFilter("done")}
                    >
                        Done ({completed})
                    </button>
                </div>

                <Button type="button" onClick={clearDone} disabled={completed === 0}>
                    Clear Done
                </Button>
            </div>

            {/* Danh sách */}
            {visible.length === 0 ? (
                <p className="note" style={{ marginTop: 12 }}>
                    {total === 0 ? "No task, add a task ✍️" : "No task matches the filter."}
                </p>
            ) : (
                <ul className="list" style={{ marginTop: 12 }}>
                    {visible.map((todo, idx) => (
                        <TodoItem
                            key={todo.id}
                            todo={todo}
                            index={idx}
                            lastIndex={visible.length - 1}
                            onToggle={toggleTodo}
                            onDelete={deleteTodo}
                            onEdit={editTodo}
                            onMove={moveTode}
                        />
                    ))}
                </ul>
            )}
        </div>
    );
}
