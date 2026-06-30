import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
  items: [],
  filter: 'all',
};

const validFilters = ['all', 'active', 'completed'];

const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: {
      reducer(state, action) {
        state.items.unshift(action.payload);
      },
      prepare(text) {
        return {
          payload: {
            id: nanoid(),
            text: text.trim(),
            completed: false,
          },
        };
      },
    },
    deleteTodo(state, action) {
      state.items = state.items.filter((todo) => todo.id !== action.payload);
    },
    toggleTodo(state, action) {
      const todo = state.items.find((item) => item.id === action.payload);

      if (todo) {
        todo.completed = !todo.completed;
      }
    },
    editTodo(state, action) {
      const { id, text } = action.payload;
      const todo = state.items.find((item) => item.id === id);

      if (todo) {
        todo.text = text.trim();
      }
    },
    setFilter(state, action) {
      if (validFilters.includes(action.payload)) {
        state.filter = action.payload;
      }
    },
  },
});

export const { addTodo, deleteTodo, toggleTodo, editTodo, setFilter } = todoSlice.actions;
export default todoSlice.reducer;
