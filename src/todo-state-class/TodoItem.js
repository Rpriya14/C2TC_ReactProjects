import React from 'react';

function TodoItem({ todo, onDelete, onToggle }) {
  const isCompleted = todo.status.toLowerCase() === 'completed';
  const emoji = isCompleted ? '✅' : '⏳';
  const statusClass = isCompleted ? 'status-completed' : 'status-pending';

  return (
    <li className="todo-item">
      <span className="task">{todo.task}</span>
      <div className="actions">
        <span className={`status ${statusClass}`} onClick={() => onToggle(todo.id)}>
          {emoji} {todo.status}
        </span>
        <button className="delete-btn" onClick={() => onDelete(todo.id)}>🗑️</button>
      </div>
    </li>
  );
}

export default TodoItem;
