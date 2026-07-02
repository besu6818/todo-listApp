import React, { useState, useEffect } from 'react';
import { MdDeleteSweep } from 'react-icons/md';
import { IoCheckmarkDoneCircle } from 'react-icons/io5';
import './App.css';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import TodoFilter from './components/TodoFilter';

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text, priority) => {
    const newTodo = {
      id: Date.now(),
      text: text,
      completed: false,
      priority: priority || 'medium',
      createdAt: new Date().toISOString()
    };
    setTodos([newTodo, ...todos]);
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const editTodo = (id, newText, newPriority) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, text: newText, priority: newPriority || todo.priority } : todo
      )
    );
  };

  const clearCompleted = () => {
    setTodos(todos.filter((todo) => !todo.completed));
  };

  const getFilteredTodos = () => {
    let filtered = todos;

    // Filter by status
    if (filter === 'active') {
      filtered = filtered.filter((todo) => !todo.completed);
    } else if (filter === 'completed') {
      filtered = filtered.filter((todo) => todo.completed);
    } else if (filter === 'high' || filter === 'medium' || filter === 'low') {
      filtered = filtered.filter((todo) => todo.priority === filter);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter((todo) =>
        todo.text.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filtered;
  };

  const activeTodosCount = todos.filter((todo) => !todo.completed).length;
  const filteredTodos = getFilteredTodos();

  return (
    <div className="App">
      <div className="todo-container">
        <h1>My Tasks</h1>
        <TodoForm addTodo={addTodo} />
        <TodoFilter
          filter={filter}
          setFilter={setFilter}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />
        <TodoList
          todos={filteredTodos}
          toggleTodo={toggleTodo}
          deleteTodo={deleteTodo}
          editTodo={editTodo}
        />
        {todos.length > 0 && (
          <div className="todo-footer">
            <span className="todo-count">
              <IoCheckmarkDoneCircle className="footer-icon" />
              {activeTodosCount} {activeTodosCount === 1 ? 'task' : 'tasks'} remaining
            </span>
            {todos.some((todo) => todo.completed) && (
              <button className="clear-completed" onClick={clearCompleted}>
                <MdDeleteSweep className="footer-icon" /> Clear Completed
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
