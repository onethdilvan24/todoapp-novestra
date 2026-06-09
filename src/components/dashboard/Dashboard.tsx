import { CheckCircle2, Circle, ListTodo, AlertCircle, TrendingUp } from 'lucide-react';
import { useAuth0 } from '@auth0/auth0-react';
import { useTodo } from '../../context/TodoContext';
import StatCard from './StatCard';
import { formatDate } from '../../utils/helpers';

export default function Dashboard() {
  const { todos, stats } = useTodo();
  const { user } = useAuth0();
  const username = user?.name ?? user?.email ?? 'there';

  const recentTodos = [...todos]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          {greeting()}, {username}
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Here's what's on your plate today.
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Tasks"
          value={stats.total}
          icon={ListTodo}
          color="blue"
          subtitle="All time"
        />
        <StatCard
          title="Completed"
          value={stats.completed}
          icon={CheckCircle2}
          color="green"
          subtitle={stats.total > 0 ? `${stats.completionRate}% done` : 'None yet'}
        />
        <StatCard
          title="Active"
          value={stats.active}
          icon={Circle}
          color="amber"
          subtitle="Needs attention"
        />
        <StatCard
          title="High Priority"
          value={stats.highPriority}
          icon={AlertCircle}
          color="red"
          subtitle="Urgent & active"
        />
      </div>

      {/* Progress section */}
      {stats.total > 0 && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-6">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp size={18} className="text-brand-600" />
            <h2 className="text-base font-semibold text-gray-800">Overall Progress</h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <div className="flex justify-between text-xs text-gray-500 mb-1.5">
                <span>{stats.completed} of {stats.total} tasks completed</span>
                <span className="font-semibold text-brand-700">{stats.completionRate}%</span>
              </div>
              <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-brand-500 to-brand-400 rounded-full transition-all duration-500"
                  style={{ width: `${stats.completionRate}%` }}
                />
              </div>
            </div>
          </div>

          {/* Mini breakdown */}
          <div className="mt-5 grid grid-cols-3 gap-3">
            {[
              { label: 'Low', count: todos.filter((t) => t.priority === 'low').length, dot: 'bg-emerald-400' },
              { label: 'Medium', count: todos.filter((t) => t.priority === 'medium').length, dot: 'bg-amber-400' },
              { label: 'High', count: todos.filter((t) => t.priority === 'high').length, dot: 'bg-red-400' },
            ].map(({ label, count, dot }) => (
              <div key={label} className="bg-gray-50 rounded-xl p-3 text-center">
                <div className="flex items-center justify-center gap-1.5 mb-1">
                  <span className={`w-2 h-2 rounded-full ${dot}`} />
                  <span className="text-xs text-gray-500">{label}</span>
                </div>
                <p className="text-lg font-bold text-gray-800">{count}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent tasks */}
      {recentTodos.length > 0 && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-6">
          <h2 className="text-base font-semibold text-gray-800 mb-4">Recent Tasks</h2>
          <ul className="space-y-3">
            {recentTodos.map((todo) => (
              <li key={todo.id} className="flex items-center gap-3">
                <span
                  className={`w-2 h-2 rounded-full shrink-0 ${
                    todo.completed ? 'bg-emerald-400' : 'bg-amber-400'
                  }`}
                />
                <span
                  className={`text-sm flex-1 truncate ${
                    todo.completed ? 'line-through text-gray-400' : 'text-gray-700'
                  }`}
                >
                  {todo.title}
                </span>
                <span className="text-xs text-gray-400 shrink-0">{formatDate(todo.createdAt)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Empty state */}
      {stats.total === 0 && (
        <div className="bg-white rounded-2xl border border-dashed border-gray-200 p-12 text-center">
          <div className="w-14 h-14 rounded-2xl bg-brand-50 flex items-center justify-center mx-auto mb-4">
            <ListTodo size={26} className="text-brand-400" />
          </div>
          <p className="text-gray-600 font-semibold">No tasks yet</p>
          <p className="text-sm text-gray-400 mt-1">Head over to <strong>My Tasks</strong> to create your first task.</p>
        </div>
      )}
    </div>
  );
}
