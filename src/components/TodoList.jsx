import { useSelector } from 'react-redux';
import TodoItem from './TodoItem';

function TodoList() {
  const { items: todos, filter } = useSelector((state) => state.todos);
  const completedCount = todos.filter((todo) => todo.completed).length;
  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') {
      return !todo.completed;
    }

    if (filter === 'completed') {
      return todo.completed;
    }

    return true;
  });

  const emptyMessage =
    filter === 'active'
      ? 'No active todos right now.'
      : filter === 'completed'
        ? 'No completed todos yet.'
        : 'Add your first task above and keep your day organized.';

  if (todos.length === 0) {
    return (
      <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
        <h2 className="text-lg font-semibold text-slate-900">No todos yet</h2>
        <p className="mt-2 text-sm text-slate-500">
          {emptyMessage}
        </p>
      </div>
    );
  }

  if (filteredTodos.length === 0) {
    return (
      <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
        <h2 className="text-lg font-semibold text-slate-900">Nothing to show</h2>
        <p className="mt-2 text-sm text-slate-500">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <section className="mt-8">
      <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="text-xl font-bold text-slate-950">Your todos</h2>
        <p className="text-sm text-slate-500">
          {completedCount} of {todos.length} completed
        </p>
      </div>

      <ul className="space-y-3">
        {filteredTodos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </ul>
    </section>
  );
}

export default TodoList;
