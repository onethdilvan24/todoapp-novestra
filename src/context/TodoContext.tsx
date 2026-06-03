import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useMemo,
  ReactNode,
} from 'react';
import { Todo, TodoAction, FilterStatus, TodoStats } from '../types';
import { todoReducer } from '../reducers/todoReducer';

const STORAGE_KEY = 'novestra_todos';

interface TodoContextValue {
  todos: Todo[];
  dispatch: React.Dispatch<TodoAction>;
  filter: FilterStatus;
  setFilter: (filter: FilterStatus) => void;
  filteredTodos: Todo[];
  stats: TodoStats;
}

const TodoContext = createContext<TodoContextValue | null>(null);

export function TodoProvider({ children }: { children: ReactNode }) {
  const [todos, dispatch] = useReducer(todoReducer, [], () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? (JSON.parse(stored) as Todo[]) : [];
    } catch {
      return [];
    }
  });

  const [filter, setFilterState] = useReducer(
    (_: FilterStatus, next: FilterStatus) => next,
    'all' as FilterStatus
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const setFilter = (f: FilterStatus) => setFilterState(f);

  const filteredTodos = useMemo(() => {
    switch (filter) {
      case 'active':
        return todos.filter((t) => !t.completed);
      case 'completed':
        return todos.filter((t) => t.completed);
      default:
        return todos;
    }
  }, [todos, filter]);

  const stats: TodoStats = useMemo(() => {
    const total = todos.length;
    const completed = todos.filter((t) => t.completed).length;
    const active = total - completed;
    const completionRate = total === 0 ? 0 : Math.round((completed / total) * 100);
    const highPriority = todos.filter((t) => t.priority === 'high' && !t.completed).length;
    return { total, completed, active, completionRate, highPriority };
  }, [todos]);

  return (
    <TodoContext.Provider value={{ todos, dispatch, filter, setFilter, filteredTodos, stats }}>
      {children}
    </TodoContext.Provider>
  );
}

export function useTodo(): TodoContextValue {
  const ctx = useContext(TodoContext);
  if (!ctx) throw new Error('useTodo must be used within a TodoProvider');
  return ctx;
}
