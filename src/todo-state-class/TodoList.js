import React from 'react';
import TodoItem from './TodoItem';

function TodoList({ items, onDelete, onToggle }) {
  if (!items || items.length === 0) return <p>No todos available.</p>;

  return (
    <ul className="todo-list">
      {items.map(item => (
        <TodoItem
          key={item.id}
          todo={item}
          onDelete={onDelete}
          onToggle={onToggle}
        />
      ))}
    </ul>
  );
}

export default TodoList;
