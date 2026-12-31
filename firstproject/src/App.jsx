import { useState } from "react";
import "./index.css";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [category, setCategory] = useState("");
  const [editingId, setEditingId] = useState(null);


  const addTodo = (e) => {
    e.preventDefault();
    if (!text.trim() || !category) return;
    setTodos([...todos, { id: Date.now(), text: text.trim(), category, done: false }]);
    setText("");
    setCategory("");
  };

  const update = (id, changes) =>
    setTodos(todos.map((t) => (t.id === id ? { ...t, ...changes } : t)));

  return (
    <main className="app">
      <h1>
      Hey!What's up
      </h1>

      <form onSubmit={addTodo}>
        <h2>CREATE A TODO</h2>
        <label className="hint" htmlFor="new">What's on your todo list?</label>
        <input id="new" className="card field" placeholder="e.g. make a video"
          value={text} onChange={(e) => setText(e.target.value)} />

        <p className="hint">Pick a category</p>
        <div className="categories">
          {["business", "personal"].map((c) => (
            <label key={c} className="card category">
              <input type="radio" name="category" className={c}
                checked={category === c} onChange={() => setCategory(c)} />
              {c}
            </label>
          ))}
        </div>

        <button className="add" disabled={!text.trim() || !category}>Add todo</button>
      </form>

      <h2>TODO LIST</h2>
      {todos.length === 0 && <p className="hint">No todos yet. Add one above.</p>}
      <ul>
        {todos.map((t) => (
          <li key={t.id} className="card item">
            <input type="checkbox" className={t.category} checked={t.done}
              aria-label="Done" onChange={() => update(t.id, { done: !t.done })} />
            <input className={t.done ? "text done" : "text"} value={t.text}
              aria-label="Todo text"
              readOnly={editingId !== t.id}
              ref={(el) => editingId === t.id && el?.focus()}
              onChange={(e) => update(t.id, { text: e.target.value })}
              onKeyDown={(e) => e.key === "Enter" && setEditingId(null)} />
            <button className="edit"
              onClick={() => setEditingId(editingId === t.id ? null : t.id)}>
              {editingId === t.id ? "Save" : "Edit"}
            </button>
            <button className="delete"
              onClick={() => setTodos(todos.filter((x) => x.id !== t.id))}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}