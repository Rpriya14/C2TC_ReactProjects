import React, { useState } from 'react';
import TodoList from './TodoList';
import './App.css';

function App() {
  // initial todo list
  const [todos, setTodos] = useState([
    { id: 1, task: 'Learn React', status: 'Completed' },
    { id: 2, task: 'Build a project', status: 'Pending' },
    { id: 3, task: 'Read documentation', status: 'Pending' }
  ]);

  const [newTask, setNewTask] = useState('');

  // add new task
  const handleAddTask = () => {
    if (newTask.trim() === '') return alert('Please enter a task!');
    const newTodo = {
      id: Date.now(),
      task: newTask,
      status: 'Pending'
    };
    setTodos([...todos, newTodo]);
    setNewTask('');
  };

  // delete task by id
  const handleDeleteTask = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  // toggle status Completed <-> Pending
  const toggleStatus = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id
        ? { ...todo, status: todo.status === 'Completed' ? 'Pending' : 'Completed' }
        : todo
    ));
  };

  return (
    <div className="props-todo-app">
      <h1 className="title">Todo List 📑</h1>

      {/* Add Task Input */}
      <div className="add-task">
        <input
          type="text"
          placeholder="Enter new task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button onClick={handleAddTask}>Add</button>
      </div>

      {/* Todo list */}
      <TodoList items={todos} onDelete={handleDeleteTask} onToggle={toggleStatus} />
    </div>
  );
}

export default App;
