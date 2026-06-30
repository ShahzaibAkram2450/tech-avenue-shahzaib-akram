import TodoForm from './components/TodoForm';
import TodoFilters from './components/TodoFilters';
import TodoList from './components/TodoList';

function App() {
  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8 sm:px-6 lg:px-8">
      <section className="mx-auto w-full max-w-2xl">
        <div className="mb-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">
            Redux Todo
          </p>
          <h1 className="mt-3 text-3xl font-bold text-slate-950 sm:text-4xl">
            Manage your tasks
          </h1>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            Add, complete, edit, and delete todos with a clean Redux Toolkit setup.
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/70 sm:p-8">
          <TodoForm />
          <TodoFilters />
          <TodoList />
        </div>
      </section>
    </main>
  );
}

export default App;
