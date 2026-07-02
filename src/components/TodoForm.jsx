import React, { useState } from 'react';
import { IoAddCircle } from 'react-icons/io5';
import { MdPriorityHigh } from 'react-icons/md';
import { BiSolidCircle } from 'react-icons/bi';
import './TodoForm.css';

function TodoForm({ addTodo }) {
  const [input, setInput] = useState('');
  const [priority, setPriority] = useState('medium');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      addTodo(input.trim(), priority);
      setInput('');
      setPriority('medium');
    }
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <div className="input-wrapper">
        <input
          type="text"
          className="todo-input"
          placeholder="What needs to be done?"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <div className="priority-selector">
          <button
            type="button"
            className={`priority-btn high ${priority === 'high' ? 'active' : ''}`}
            onClick={() => setPriority('high')}
            title="High Priority"
          >
            <MdPriorityHigh />
          </button>
          <button
            type="button"
            className={`priority-btn medium ${priority === 'medium' ? 'active' : ''}`}
            onClick={() => setPriority('medium')}
            title="Medium Priority"
          >
            <BiSolidCircle />
          </button>
          <button
            type="button"
            className={`priority-btn low ${priority === 'low' ? 'active' : ''}`}
            onClick={() => setPriority('low')}
            title="Low Priority"
          >
            <BiSolidCircle />
          </button>
        </div>
      </div>
      <button type="submit" className="todo-button">
        <IoAddCircle className="btn-icon" /> Add Task
      </button>
    </form>
  );
}

export default TodoForm;
