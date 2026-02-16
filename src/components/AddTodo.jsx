import { useState } from "react";
import { useTodos } from "../hooks/useTodos";

export default function AddTodo() {
  const { addTodo } = useTodos();
  const [task, setTask] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    addTodo(task);
    setTask("");
  };

  return (
    <form onSubmit={onSubmit} style={{ display: "flex", gap: 8 }}>
      <input
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Add a task..."
        aria-label="Task"
      />
      <button type="submit">Add</button>
    </form>
  );
}