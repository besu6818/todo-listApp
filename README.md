# 🎯 To-Do List App

A beautiful, modern, and fully-featured to-do list application built with React and React Icons.

## ✨ Features

### Core Functionality
- ➕ **Add Tasks** - Quick task creation with one click
- ✏️ **Edit Tasks** - Double-click or use edit button to modify
- ✅ **Toggle Completion** - Check/uncheck tasks with smooth animations
- 🗑️ **Delete Tasks** - Remove unwanted tasks instantly
- 💾 **Auto-Save** - All tasks persist in browser local storage

### Advanced Features
- 🎨 **Priority Levels** - Set High (🔴), Medium (🟡), or Low (🟢) priority for each task
- 🔍 **Search** - Instantly filter tasks by keyword
- 🏷️ **Smart Filters**:
  - View All tasks
  - Show only Active tasks
  - Show only Completed tasks
  - Filter by Priority level (High/Medium/Low)
- 📊 **Task Counter** - Real-time count of remaining tasks
- 🧹 **Bulk Actions** - Clear all completed tasks at once

### Design
- 🎨 **Stunning UI** - Purple gradient background with floating animations
- 🌈 **Color-Coded Priorities** - Visual indicators for task importance
- ✨ **Smooth Animations** - Engaging hover effects and transitions
- 📱 **Responsive Design** - Works beautifully on all screen sizes
- 🎯 **Modern Icons** - Professional React Icons throughout

## 🚀 Installation

1. Navigate to the project directory:
   ```bash
   cd to-do-list
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

## 📖 Usage Guide

### Adding a Task
1. Type your task in the input field
2. Select priority level: High 🔴, Medium 🟡, or Low 🟢
3. Click "Add Task" or press Enter

### Managing Tasks
- **Complete**: Click the checkbox to mark as done
- **Edit**: Click the ✏️ icon or double-click the task text
- **Delete**: Click the 🗑️ icon to remove
- **Change Priority**: While editing, select a new priority level

### Filtering & Search
- **Search Bar**: Type keywords to filter tasks instantly
- **Status Filters**: All / Active / Completed
- **Priority Filters**: Filter by High / Medium / Low priority
- **Clear Completed**: Remove all finished tasks in one click

## 🛠️ Technologies Used

- **React 18** - Modern React with Hooks
- **React Icons** - Professional icon library
- **CSS3** - Advanced animations and gradients
- **Local Storage API** - Persistent data storage
- **React Hooks** - useState, useEffect for state management

## 📁 Project Structure

```
to-do-list/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── TodoForm.js & .css      # Add new tasks
│   │   ├── TodoItem.js & .css      # Individual task component
│   │   ├── TodoList.js & .css      # Task list container
│   │   └── TodoFilter.js & .css    # Search & filter controls
│   ├── App.js & .css               # Main app component
│   ├── index.js                     # Entry point
│   └── index.css                    # Global styles
├── package.json
└── README.md
```

## 🎨 Color Scheme

- **Primary Gradient**: Purple (#667eea) to Violet (#764ba2)
- **High Priority**: Red (#ff6b6b)
- **Medium Priority**: Yellow (#fdcb6e)
- **Low Priority**: Cyan (#48dbfb)

## 🌟 Key Features in Detail

### Priority System
Each task can be assigned a priority level that affects its visual appearance:
- High priority tasks display with red indicators
- Medium priority with yellow indicators
- Low priority with cyan indicators

### Smart Filtering
Combine search with filters for powerful task management:
- Search by keywords while filtering by status
- Filter by priority to focus on urgent tasks
- View active tasks only to see what needs attention

### Data Persistence
All tasks are automatically saved to browser local storage:
- No database required
- Tasks persist across browser sessions
- Automatic save on every change

## 📝 Tips

- Double-click any task to edit it quickly
- Use keyboard shortcuts: Enter to save, Escape to cancel
- Hover over tasks to reveal action buttons
- Keep your task list organized with priorities and filters

## 🤝 Contributing

Feel free to fork this project and add your own features!

## 📄 License

This project is open source and available for personal and educational use.

---

**Enjoy organizing your tasks! 🎉**
