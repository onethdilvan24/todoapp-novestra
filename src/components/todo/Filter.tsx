import { FilterStatus } from '../../types';
import { useTodo } from '../../context/TodoContext';

const FILTERS: { label: string; value: FilterStatus }[] = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Completed', value: 'completed' },
];

export default function Filter() {
  const { filter, setFilter, stats } = useTodo();

  const counts: Record<FilterStatus, number> = {
    all: stats.total,
    active: stats.active,
    completed: stats.completed,
  };

  return (
    <div className="flex gap-1 bg-gray-100 p-1 rounded-xl">
      {FILTERS.map(({ label, value }) => (
        <button
          key={value}
          onClick={() => setFilter(value)}
          className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-sm font-medium transition-all ${
            filter === value
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          {label}
          <span
            className={`text-xs px-1.5 py-0.5 rounded-full font-semibold ${
              filter === value
                ? 'bg-brand-100 text-brand-700'
                : 'bg-gray-200 text-gray-500'
            }`}
          >
            {counts[value]}
          </span>
        </button>
      ))}
    </div>
  );
}
