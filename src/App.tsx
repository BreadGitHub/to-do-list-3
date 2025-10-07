import React, { useState } from 'react';
import { addTodo, addTodoAsync, setFilter, startLoading, endLoading } from './features/todosSlice';
import type { RootState } from './store';
import TodoList from './components/TodoList';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch } from './store';
import styles from './App.module.css';


function App() {
  const dispatch = useDispatch<AppDispatch>();
  const { loading } = useSelector((state: RootState) => state.todos);
  const [input, setInput] = useState('');

  const handleAdd = () => {
    if (input.trim()) {
      dispatch(addTodo(input));
      setInput('');
    }
  };

  const handleAddAsync = () => {
    dispatch(addTodoAsync(input));
    setInput('');
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Redux Todo List</h1>

      <div className={styles.inputGroup}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="New task"
          disabled={loading}
        />
        <button onClick={handleAdd} disabled={loading}>Add</button>
      </div>

      {loading && <div className={styles.loading}>Loading...</div>}

      <div className={styles.buttons}>
        <button onClick={() => dispatch(setFilter('all'))}>All</button>
        <button onClick={() => dispatch(setFilter('active'))}>Active</button>
        <button onClick={() => dispatch(setFilter('completed'))}>Completed</button>
      </div>

      <TodoList />
    </div>
  );
}

export default App;