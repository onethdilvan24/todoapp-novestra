import { useState } from 'react';
import { Plus, X, Loader } from 'lucide-react';
import { useTodo } from '../context/TodoContext';
import TodoList from '../components/todo/TodoList';
import TodoForm from '../components/todo/TodoForm';
import Filter from '../components/todo/Filter';
import { Todo } from '../types';

export default function TodosPage() {
  const { filteredTodos, isLoading, error, addTodo, updateTodo, deleteTodo, toggleTodo } = useTodo();
  const [showAddPanel, setShowAddPanel] = useState(false);

  const handleAdd = async (data: Omit<Todo, 'id' | 'createdAt'>) => {
    await addTodo(data);
    setShowAddPanel(false);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-32">
        <Loader size={28} className="text-brand-600 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Tasks</h1>
          <p className="text-sm text-gray-500 mt-0.5">Manage and track your to-dos.</p>
        </div>
        <button
          onClick={() => setShowAddPanel((p) => !p)}
          className={`flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl transition-all ${
            showAddPanel
              ? 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              : 'bg-brand-600 text-white hover:bg-brand-700 shadow-sm'
          }`}
        >
          {showAddPanel ? (
            <>
              <X size={15} />
              Cancel
            </>
          ) : (
            <>
              <Plus size={15} />
              New Task
            </>
          )}
        </button>
      </div>

      {error && (
        <div className="px-4 py-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600">
          {error}
        </div>
      )}

      {/* Add task panel */}
      {showAddPanel && (
        <div className="bg-white rounded-2xl border border-brand-200 shadow-card p-5">
          <h2 className="text-sm font-semibold text-gray-700 mb-4">Create a new task</h2>
          <TodoForm onSubmit={handleAdd} onCancel={() => setShowAddPanel(false)} />
        </div>
      )}

      {/* Filter tabs */}
      <Filter />

      {/* Task list */}
      <TodoList
        todos={filteredTodos}
        onToggle={toggleTodo}
        onEdit={(id, updates) => updateTodo(id, updates)}
        onDelete={deleteTodo}
      />
    </div>
  );
}
