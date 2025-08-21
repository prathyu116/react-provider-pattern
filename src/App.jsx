import React from 'react';
import { TodoProvider } from './context/TodoContext';
import TodoApp from './pages/TodoApp';

function App() {
  return (
    <TodoProvider>
      <div className="App">
        <TodoApp />
      </div>
    </TodoProvider>
  );
}

export default App;
