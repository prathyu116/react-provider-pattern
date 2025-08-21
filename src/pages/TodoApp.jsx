import React from 'react';
import AddTodo from '../components/AddTodo';
import TodoList from '../components/TodoList';
import { useTodos } from '../hooks/useTodos';

const TodoApp = () => {
  const { todos } = useTodos();

  const totalTodos = todos.length;
  const completedTodos = todos.filter(todo => todo.completed).length;
  const activeTodos = totalTodos - completedTodos;

  return (
    <div className="todo-app">
      <header className="app-header">
        <h1>Todo App</h1>
        <div className="stats">
          <span>Total: {totalTodos}</span>
          <span>Active: {activeTodos}</span>
          <span>Completed: {completedTodos}</span>
        </div>
      </header>
      
      <main className="app-main">
        <AddTodo />
        <TodoList />
      </main>
    </div>
  );
};

export default TodoApp;
