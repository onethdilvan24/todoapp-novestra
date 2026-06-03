import { useState } from 'react';
import { Pencil, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { Todo } from '../../types';
import { formatDate } from '../../utils/helpers';
import TodoForm from './TodoForm';

interface Props {
  todo: Todo;
  onToggle: (id: string) => void;
  onEdit: (id: string, updates: Partial<Omit<Todo, 'id' | 'createdAt'>>) => void;
  onDelete: (id: string) => void;
}

const priorityConfig: Record<Todo['priority'], { label: string; dot: string }> = {
  low: { label: 'Low', dot: 'bg-emerald-400' },
  medium: { label: 'Medium', dot: 'bg-amber-400' },
  high: { label: 'High', dot: 'bg-red-400' },
};

export default function TodoItem({ todo, onToggle, onEdit, onDelete }: Props) {
  const [editing, setEditing] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const handleEdit = (data: Omit<Todo, 'id' | 'createdAt'>) => {
    onEdit(todo.id, data);
    setEditing(false);
  };

  if (editing) {
    return (
      <li className="bg-white border border-brand-200 rounded-2xl p-4 shadow-sm">
        <TodoForm initialTodo={todo} onSubmit={handleEdit} onCancel={() => setEditing(false)} />
      </li>
    );
  }

  const cfg = priorityConfig[todo.priority];

  return (
    <li
      className={`group bg-white border rounded-2xl p-4 shadow-card transition-all hover:shadow-card-hover ${
        todo.completed ? 'border-gray-100 opacity-70' : 'border-gray-200'
      }`}
    >
      <div className="flex items-start gap-3">
        {/* Checkbox */}
        <button
          onClick={() => onToggle(todo.id)}
          className={`mt-0.5 w-5 h-5 shrink-0 rounded-full border-2 flex items-center justify-center transition-all ${
            todo.completed
              ? 'bg-brand-600 border-brand-600'
              : 'border-gray-300 hover:border-brand-400'
          }`}
          aria-label={todo.completed ? 'Mark incomplete' : 'Mark complete'}
        >
          {todo.completed && (
            <svg viewBox="0 0 10 8" fill="none" className="w-3 h-2.5">
              <path
                d="M1 4l2.5 2.5L9 1"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className={`text-sm font-medium leading-snug ${
                todo.completed ? 'line-through text-gray-400' : 'text-gray-800'
              }`}
            >
              {todo.title}
            </span>
            {/* Priority badge */}
            <span className="flex items-center gap-1">
              <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
              <span className="text-xs text-gray-400">{cfg.label}</span>
            </span>
          </div>

          {/* Expandable description */}
          {todo.description && (
            <>
              <button
                onClick={() => setExpanded((p) => !p)}
                className="mt-1 flex items-center gap-1 text-xs text-gray-400 hover:text-gray-600 transition-colors"
              >
                {expanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                {expanded ? 'Hide' : 'Details'}
              </button>
              {expanded && (
                <p className="mt-1.5 text-xs text-gray-500 leading-relaxed">{todo.description}</p>
              )}
            </>
          )}

          <p className="mt-1 text-xs text-gray-400">{formatDate(todo.createdAt)}</p>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => setEditing(true)}
            className="p-1.5 rounded-lg text-gray-400 hover:text-brand-600 hover:bg-brand-50 transition-colors"
            aria-label="Edit task"
          >
            <Pencil size={15} />
          </button>
          <button
            onClick={() => onDelete(todo.id)}
            className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"
            aria-label="Delete task"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>
    </li>
  );
}
