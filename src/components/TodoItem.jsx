import React, { useState } from 'react';
import { MdEdit, MdDelete, MdPriorityHigh } from 'react-icons/md';
import { BiSolidCircle } from 'react-icons/bi';
import { IoCheckmarkCircle } from 'react-icons/io5';
import './TodoItem.css';

function TodoItem({ todo, toggleTodo, deleteTodo, editTodo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [editPriority, setEditPriority] = useState(todo.priority);

  const handleEdit = () => {
    if (editText.trim() && editText !== todo.text) {
      editTodo(todo.id, editText.trim(), editPriority);
    }
    setIsEditing(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleEdit();
    } else if (e.key === 'Escape') {
      setEditText(todo.text);
      setEditPriority(todo.priority);
      setIsEditing(false);
    }
  };

  const getPriorityIcon = () => {
    switch (todo.priority) {
      case 'high':
        return <MdPriorityHigh className="priority-icon high-icon" />;
      case 'low':
        return <BiSolidCircle className="priority-icon low-icon" />;
      default:
        return <BiSolidCircle className="priority-icon medium-icon" />;
    }
  };

  const getPriorityClass = () => {
    return `priority-${todo.priority}`;
  };

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''} ${getPriorityClass()}`}>
      <input
        type="checkbox"
        className="todo-checkbox"
        checked={todo.completed}
        onChange={() => toggleTodo(todo.id)}
      />
      
      <span className="priority-indicator">{getPriorityIcon()}</span>
      
      {isEditing ? (
        <div className="edit-container">
          <input
            type="text"
            className="todo-edit-input"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onBlur={handleEdit}
            onKeyDown={handleKeyPress}
            autoFocus
          />
          <div className="edit-priority-selector">
            <button
              type="button"
              className={`edit-priority-btn high ${editPriority === 'high' ? 'active' : ''}`}
              onClick={() => setEditPriority('high')}
            >
              <MdPriorityHigh />
            </button>
            <button
              type="button"
              className={`edit-priority-btn medium ${editPriority === 'medium' ? 'active' : ''}`}
              onClick={() => setEditPriority('medium')}
            >
              <BiSolidCircle />
            </button>
            <button
              type="button"
              className={`edit-priority-btn low ${editPriority === 'low' ? 'active' : ''}`}
              onClick={() => setEditPriority('low')}
            >
              <BiSolidCircle />
            </button>
          </div>
        </div>
      ) : (
        <span
          className="todo-text"
          onDoubleClick={() => !todo.completed && setIsEditing(true)}
        >
          {todo.text}
        </span>
      )}

      <div className="todo-actions">
        {!isEditing && !todo.completed && (
          <button
            className="todo-action-btn edit-btn"
            onClick={() => setIsEditing(true)}
            title="Edit"
          >
            <MdEdit />
          </button>
        )}
        <button
          className="todo-action-btn delete-btn"
          onClick={() => deleteTodo(todo.id)}
          title="Delete"
        >
          <MdDelete />
        </button>
      </div>
    </li>
  );
}

export default TodoItem;
