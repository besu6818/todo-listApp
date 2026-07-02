import React from 'react';
import { MdInbox } from 'react-icons/md';
import TodoItem from './TodoItem';
import './TodoList.css';

function TodoList({ todos, toggleTodo, deleteTodo, editTodo }) {
  if (todos.length === 0) {
    return (
      <div className="empty-state">
        <MdInbox className="empty-icon" />
        <p>No tasks yet. Add one above to get started!</p>
      </div>
    );
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          toggleTodo={toggleTodo}
          deleteTodo={deleteTodo}
          editTodo={editTodo}
        />
      ))}
    </ul>
  );
}

export default TodoList;
