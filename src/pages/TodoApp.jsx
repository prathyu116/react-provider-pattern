import AddTodo from "../components/AddTodo";
import TodoList from "../components/TodoList";

export default function TodoApp() {
  return (
    <div style={{ maxWidth: 600, margin: "40px auto", padding: 16 }}>
      <h1>Todo App (Provider Pattern)</h1>
      <AddTodo />
      <TodoList />
    </div>
  );
}