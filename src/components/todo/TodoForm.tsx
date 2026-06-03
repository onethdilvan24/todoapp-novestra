import { useState, useEffect, FormEvent } from 'react';
import { Plus, X } from 'lucide-react';
import { Todo } from '../../types';

interface Props {
  onSubmit: (data: Omit<Todo, 'id' | 'createdAt'>) => void;
  onCancel?: () => void;
  initialTodo?: Todo;
  compact?: boolean;
}

export default function TodoForm({ onSubmit, onCancel, initialTodo, compact = false }: Props) {
  const [title, setTitle] = useState(initialTodo?.title ?? '');
  const [description, setDescription] = useState(initialTodo?.description ?? '');
  const [priority, setPriority] = useState<Todo['priority']>(initialTodo?.priority ?? 'medium');

  useEffect(() => {
    if (initialTodo) {
      setTitle(initialTodo.title);
      setDescription(initialTodo.description ?? '');
      setPriority(initialTodo.priority);
    }
  }, [initialTodo]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    onSubmit({ title: trimmed, description: description.trim() || undefined, priority, completed: initialTodo?.completed ?? false });
    if (!initialTodo) {
      setTitle('');
      setDescription('');
      setPriority('medium');
    }
  };

  const priorityOptions: { value: Todo['priority']; label: string; color: string }[] = [
    { value: 'low', label: 'Low', color: 'text-emerald-600 bg-emerald-50 border-emerald-200' },
    { value: 'medium', label: 'Medium', color: 'text-amber-600 bg-amber-50 border-amber-200' },
    { value: 'high', label: 'High', color: 'text-red-600 bg-red-50 border-red-200' },
  ];

  return (
    <form onSubmit={handleSubmit} className={compact ? '' : 'space-y-3'}>
      {compact ? (
        /* Inline compact row */
        <div className="flex gap-2">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Add a new task…"
            className="flex-1 px-4 py-2.5 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent placeholder:text-gray-400"
          />
          <button
            type="submit"
            disabled={!title.trim()}
            className="flex items-center gap-1.5 px-4 py-2.5 bg-brand-600 text-white text-sm font-medium rounded-xl hover:bg-brand-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            <Plus size={16} />
            Add
          </button>
        </div>
      ) : (
        /* Full edit form */
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
              Task title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="What needs to be done?"
              autoFocus
              className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent placeholder:text-gray-400"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
              Description (optional)
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add details…"
              rows={2}
              className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent placeholder:text-gray-400 resize-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
              Priority
            </label>
            <div className="flex gap-2">
              {priorityOptions.map(({ value, label, color }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setPriority(value)}
                  className={`flex-1 py-1.5 text-xs font-semibold rounded-lg border transition-all ${
                    priority === value ? color + ' border-current' : 'text-gray-400 bg-gray-50 border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex gap-2 pt-1">
            <button
              type="submit"
              disabled={!title.trim()}
              className="flex-1 py-2.5 bg-brand-600 text-white text-sm font-semibold rounded-xl hover:bg-brand-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              {initialTodo ? 'Save changes' : 'Create task'}
            </button>
            {onCancel && (
              <button
                type="button"
                onClick={onCancel}
                className="px-4 py-2.5 text-sm font-semibold text-gray-500 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors flex items-center gap-1"
              >
                <X size={14} />
                Cancel
              </button>
            )}
          </div>
        </div>
      )}
    </form>
  );
}
