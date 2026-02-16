import { useTodos } from "../hooks/useTodos";
import TodoItem from "./TodoItem";

export default function TodoList() {
  const { todos, clearCompleted } = useTodos();

  if (todos.length === 0) return <p>No todos yet.</p>;

  return (
    <>
      <ul style={{ paddingLeft: 0, listStyle: "none", display: "grid", gap: 8 }}>
        {todos.map((t) => (
          <TodoItem key={t.id} todo={t} />
        ))}
      </ul>
      <button onClick={clearCompleted}>Clear completed</button>
    </>
  );
}