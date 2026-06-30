import { useDispatch, useSelector } from 'react-redux';
import { setFilter } from '../features/todos/todoSlice';

const filters = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Completed', value: 'completed' },
];

function TodoFilters() {
  const dispatch = useDispatch();
  const { filter, items } = useSelector((state) => state.todos);
  const activeCount = items.filter((todo) => !todo.completed).length;
  const completedCount = items.filter((todo) => todo.completed).length;

  const getCount = (value) => {
    if (value === 'active') {
      return activeCount;
    }

    if (value === 'completed') {
      return completedCount;
    }

    return items.length;
  };

  return (
    <div className="mt-6 rounded-2xl bg-slate-100 p-2">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        {filters.map((item) => {
          const isSelected = filter === item.value;

          return (
            <button
              key={item.value}
              type="button"
              onClick={() => dispatch(setFilter(item.value))}
              className={`rounded-xl px-4 py-3 text-sm font-semibold transition focus:outline-none focus:ring-4 focus:ring-blue-100 ${
                isSelected
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-slate-600 hover:bg-white/70 hover:text-slate-950'
              }`}
              aria-pressed={isSelected}
            >
              {item.label}
              <span className="ml-2 rounded-full bg-slate-200 px-2 py-0.5 text-xs text-slate-600">
                {getCount(item.value)}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default TodoFilters;
