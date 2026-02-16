import { useTodos } from "../hooks/useTodos";

export default function TodoItem({ todo }) {
  const { toggleTodo, deleteTodo } = useTodos();

  return (
    <li style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleTodo(todo.id)}
        aria-label={`toggle ${todo.task}`}
      />
      <span
        style={{
          flex: 1,
          textDecoration: todo.completed ? "line-through" : "none",
        }}
      >
        {todo.task}
      </span>
      <button onClick={() => deleteTodo(todo.id)} aria-label="delete">
        ❌
      </button>
    </li>
  );
}