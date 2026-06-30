import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { deleteTodo, editTodo, toggleTodo } from '../features/todos/todoSlice';

function TodoItem({ todo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftText, setDraftText] = useState(todo.text);
  const dispatch = useDispatch();

  const handleSave = () => {
    if (!draftText.trim()) {
      setDraftText(todo.text);
      setIsEditing(false);
      return;
    }

    dispatch(editTodo({ id: todo.id, text: draftText }));
    setIsEditing(false);
  };

  const handleCancel = () => {
    setDraftText(todo.text);
    setIsEditing(false);
  };

  return (
    <li className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 flex-1 items-start gap-3">
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => dispatch(toggleTodo(todo.id))}
            aria-label={`Mark ${todo.text} as ${todo.completed ? 'active' : 'completed'}`}
            className="mt-1 h-5 w-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
          />

          {isEditing ? (
            <label className="sr-only" htmlFor={`edit-${todo.id}`}>
              Edit todo
            </label>
          ) : null}

          {isEditing ? (
            <input
              id={`edit-${todo.id}`}
              type="text"
              value={draftText}
              onChange={(event) => setDraftText(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  handleSave();
                }

                if (event.key === 'Escape') {
                  handleCancel();
                }
              }}
              className="min-h-10 w-full rounded-xl border border-slate-300 px-3 text-slate-900 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            />
          ) : (
            <span
              className={`break-words text-base ${
                todo.completed ? 'text-slate-400 line-through' : 'text-slate-800'
              }`}
            >
              {todo.text}
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-2 sm:justify-end">
          {isEditing ? (
            <>
              <button
                type="button"
                onClick={handleSave}
                className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700 focus:outline-none focus:ring-4 focus:ring-emerald-100"
              >
                Save
              </button>
              <button
                type="button"
                onClick={handleCancel}
                className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 focus:outline-none focus:ring-4 focus:ring-slate-100"
              >
                Cancel
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="rounded-xl border border-blue-200 px-4 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-50 focus:outline-none focus:ring-4 focus:ring-blue-100"
            >
              Edit
            </button>
          )}

          <button
            type="button"
            onClick={() => dispatch(deleteTodo(todo.id))}
            className="rounded-xl border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50 focus:outline-none focus:ring-4 focus:ring-red-100"
          >
            Delete
          </button>
        </div>
      </div>
    </li>
  );
}

export default TodoItem;
