import { configureStore } from '@reduxjs/toolkit';
import todosReducer from './features/todosSlice';

export const store = configureStore({
  reducer: {
    todos: todosReducer,
  },
});

// Типы для использования в компонентам
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;