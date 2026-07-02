import React from 'react';
import { IoSearch } from 'react-icons/io5';
import { MdSelectAll, MdPending, MdCheckCircle, MdPriorityHigh } from 'react-icons/md';
import { BiSolidCircle } from 'react-icons/bi';
import './TodoFilter.css';

function TodoFilter({ filter, setFilter, searchTerm, setSearchTerm }) {
  return (
    <div className="todo-filter-container">
      <div className="search-box">
        <IoSearch className="search-icon" />
        <input
          type="text"
          className="search-input"
          placeholder="Search tasks..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      
      <div className="filter-buttons">
        <button
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          <MdSelectAll className="filter-icon" /> All
        </button>
        <button
          className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
          onClick={() => setFilter('active')}
        >
          <MdPending className="filter-icon" /> Active
        </button>
        <button
          className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
          onClick={() => setFilter('completed')}
        >
          <MdCheckCircle className="filter-icon" /> Completed
        </button>
      </div>

      <div className="priority-filters">
        <button
          className={`priority-filter high ${filter === 'high' ? 'active' : ''}`}
          onClick={() => setFilter('high')}
          title="High Priority"
        >
          <MdPriorityHigh /> High
        </button>
        <button
          className={`priority-filter medium ${filter === 'medium' ? 'active' : ''}`}
          onClick={() => setFilter('medium')}
          title="Medium Priority"
        >
          <BiSolidCircle /> Medium
        </button>
        <button
          className={`priority-filter low ${filter === 'low' ? 'active' : ''}`}
          onClick={() => setFilter('low')}
          title="Low Priority"
        >
          <BiSolidCircle /> Low
        </button>
      </div>
    </div>
  );
}

export default TodoFilter;
