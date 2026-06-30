import { configureStore } from '@reduxjs/toolkit';
import todosReducer from '../features/todos/todoSlice';

const TODOS_STORAGE_KEY = 'redux-todo-items';

const loadTodos = () => {
  try {
    const savedTodos = localStorage.getItem(TODOS_STORAGE_KEY);

    if (!savedTodos) {
      return [];
    }

    const parsedTodos = JSON.parse(savedTodos);
    return Array.isArray(parsedTodos) ? parsedTodos : [];
  } catch {
    return [];
  }
};

const saveTodos = (todos) => {
  try {
    localStorage.setItem(TODOS_STORAGE_KEY, JSON.stringify(todos));
  } catch {
    // Ignore storage errors so todo updates still work in restricted browsers.
  }
};

export const store = configureStore({
  reducer: {
    todos: todosReducer,
  },
  preloadedState: {
    todos: {
      items: loadTodos(),
      filter: 'all',
    },
  },
});

store.subscribe(() => {
  saveTodos(store.getState().todos.items);
});
