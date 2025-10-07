import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { toggleTodo, deleteTodo, editTodo } from '../features/todosSlice';

import styles from './TodoItem.module.css';

interface TodoItemProps {
  id: number;
  text: string;
  completed: boolean;
}

const TodoItem: React.FC<TodoItemProps> = ({ id, text, completed }) => {
  const dispatch = useDispatch();
  const [editMode, setEditMode] = useState(false);
  const [editText, setEditText] = useState(text);

  const handleSave = () => {
    dispatch(editTodo({ id, text: editText }));
    setEditMode(false);
  };

  return (
    <li className={styles.todoItem}>
      <input
        type="checkbox"
        checked={completed}
        onChange={() => dispatch(toggleTodo(id))}
      />
      {editMode ? (
        <input
          className={styles.editInput}
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onBlur={handleSave}
          onKeyDown={(e) => e.key === 'Enter' && handleSave()}
        />
      ) : (
        <span
          className={`${styles.todoText} ${completed ? styles.completed : ''}`}
          onDoubleClick={() => setEditMode(true)}
        >
          {text}
        </span>
      )}
      <button onClick={() => dispatch(deleteTodo(id))} style={{ marginLeft: 8 }}>
        Delete
      </button>
    </li>
  );
};

export default TodoItem;