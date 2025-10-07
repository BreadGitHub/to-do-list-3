import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store';
import TodoItem from './TodoItem';

const TodoList: React.FC = () => {
  const { list, filter } = useSelector((state: RootState) => ({
    list: state.todos.list,
    filter: state.todos.filter,
  }));

  const filteredTodos = list.filter((todo) => {
    if (filter === 'all') return true;
    if (filter === 'completed') return todo.completed;
    if (filter === 'active') return !todo.completed;
  });

  return (
    <ul>
      {filteredTodos.map((todo) => (
        <TodoItem
          key={todo.id}
          id={todo.id}
          text={todo.text}
          completed={todo.completed}
        />
      ))}
    </ul>
  );
};

export default TodoList;