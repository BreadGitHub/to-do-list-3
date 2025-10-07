import { createSlice, type PayloadAction, createAsyncThunk } from '@reduxjs/toolkit';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

interface TodosState {
  list: Todo[];
  filter: 'all' | 'completed' | 'active';
  loading: boolean;
}

const initialState: TodosState = {
  list: [],
  filter: 'all',
  loading: false,
};

let nextId = 1;

export const addTodoAsync = createAsyncThunk(
  'todos/addAsync',
  async (text: string, _thunkAPI) => {
    return new Promise<Todo>((resolve) => {
      setTimeout(() => {
        resolve({ id: nextId++, text, completed: false });
      }, 500);
    });
  }
);

const todosSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: (state, action: PayloadAction<string>) => {
      state.list.push({ id: nextId++, text: action.payload, completed: false });
    },
    toggleTodo: (state, action: PayloadAction<number>) => {
      const todo = state.list.find(t => t.id === action.payload);
      if (todo) todo.completed = !todo.completed;
    },
    deleteTodo: (state, action: PayloadAction<number>) => {
      state.list = state.list.filter(t => t.id !== action.payload);
    },
    setFilter: (state, action: PayloadAction<'all' | 'completed' | 'active'>) => {
      state.filter = action.payload;
    },
    startLoading: (state) => {
      state.loading = true;
    },
    endLoading: (state) => {
      state.loading = false;
    },
    editTodo: (state, action: PayloadAction<{ id: number; text: string }>) => {
      const todo = state.list.find(t => t.id === action.payload.id);
      if (todo) {
        todo.text = action.payload.text;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(addTodoAsync.pending, (state) => {
        state.loading = true;
      })
      .addCase(addTodoAsync.fulfilled, (state, action) => {
        state.list.push(action.payload);
        state.loading = false;
      })
      .addCase(addTodoAsync.rejected, (state) => {
        state.loading = false;
      });
  }
});

export const {
  addTodo,
  toggleTodo,
  deleteTodo,
  setFilter,
  startLoading,
  endLoading,
  editTodo,
} = todosSlice.actions;

export default todosSlice.reducer;