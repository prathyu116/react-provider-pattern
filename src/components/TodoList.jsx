import React from 'react';
import { useTodos } from '../hooks/useTodos';
import TodoItem from './TodoItem';

const TodoList = () => {
  const { todos, clearCompleted } = useTodos();

  const activeTodos = todos.filter(todo => !todo.completed);
  const completedTodos = todos.filter(todo => todo.completed);

  return (
    <div className="todo-list">
      {todos.length === 0 ? (
        <p className="empty-message">No todos yet. Add one above!</p>
      ) : (
        <>
          {activeTodos.length > 0 && (
            <div className="active-todos">
              <h3>Active Todos ({activeTodos.length})</h3>
              {activeTodos.map(todo => (
                <TodoItem key={todo.id} todo={todo} />
              ))}
            </div>
          )}

          {completedTodos.length > 0 && (
            <div className="completed-todos">
              <div className="completed-header">
                <h3>Completed Todos ({completedTodos.length})</h3>
                <button onClick={clearCompleted} className="clear-completed">
                  Clear Completed
                </button>
              </div>
              {completedTodos.map(todo => (
                <TodoItem key={todo.id} todo={todo} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default TodoList;
