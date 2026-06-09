import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useMemo,
  useCallback,
  ReactNode,
  useState,
} from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import { Todo, FilterStatus, TodoStats } from '../types';
import { todoReducer } from '../reducers/todoReducer';
import { useApi, CreateTodoPayload, UpdateTodoPayload } from '../services/api';

interface TodoContextValue {
  todos: Todo[];
  filter: FilterStatus;
  setFilter: (filter: FilterStatus) => void;
  filteredTodos: Todo[];
  stats: TodoStats;
  isLoading: boolean;
  error: string | null;
  addTodo: (data: Omit<Todo, 'id' | 'createdAt'>) => Promise<void>;
  updateTodo: (id: string, updates: Partial<Omit<Todo, 'id' | 'createdAt'>>) => Promise<void>;
  deleteTodo: (id: string) => Promise<void>;
  toggleTodo: (id: string) => Promise<void>;
}

const TodoContext = createContext<TodoContextValue | null>(null);

export function TodoProvider({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth0();
  const api = useApi();

  const [todos, dispatch] = useReducer(todoReducer, []);
  const [filter, setFilter] = useState<FilterStatus>('all');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch todos from API when user is authenticated
  useEffect(() => {
    if (!isAuthenticated) return;

    setIsLoading(true);
    setError(null);

    api.getTodos()
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load todos (${res.status})`);
        return res.json() as Promise<Todo[]>;
      })
      .then((data) => {
        dispatch({ type: 'SET_TODOS', payload: data });
      })
      .catch((err: Error) => setError(err.message))
      .finally(() => setIsLoading(false));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated]);

  const addTodo = useCallback(async (data: Omit<Todo, 'id' | 'createdAt'>) => {
    const res = await api.createTodo(data as CreateTodoPayload);
    if (!res.ok) throw new Error(`Failed to create todo (${res.status})`);
    const newTodo = (await res.json()) as Todo;
    dispatch({ type: 'SET_TODOS', payload: [newTodo, ...todos] });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [todos]);

  const updateTodo = useCallback(async (
    id: string,
    updates: Partial<Omit<Todo, 'id' | 'createdAt'>>
  ) => {
    const res = await api.updateTodo(id, updates as UpdateTodoPayload);
    if (!res.ok) throw new Error(`Failed to update todo (${res.status})`);
    const updated = (await res.json()) as Todo;
    dispatch({ type: 'EDIT_TODO', payload: { id, updates: updated } });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const deleteTodo = useCallback(async (id: string) => {
    const res = await api.deleteTodo(id);
    if (!res.ok) throw new Error(`Failed to delete todo (${res.status})`);
    dispatch({ type: 'DELETE_TODO', payload: id });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleTodo = useCallback(async (id: string) => {
    const todo = todos.find((t) => t.id === id);
    if (!todo) return;
    const res = await api.updateTodo(id, { completed: !todo.completed });
    if (!res.ok) throw new Error(`Failed to toggle todo (${res.status})`);
    const updated = (await res.json()) as Todo;
    dispatch({ type: 'EDIT_TODO', payload: { id, updates: { completed: updated.completed } } });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [todos]);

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
    <TodoContext.Provider
      value={{
        todos,
        filter,
        setFilter,
        filteredTodos,
        stats,
        isLoading,
        error,
        addTodo,
        updateTodo,
        deleteTodo,
        toggleTodo,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
}

export function useTodo(): TodoContextValue {
  const ctx = useContext(TodoContext);
  if (!ctx) throw new Error('useTodo must be used within a TodoProvider');
  return ctx;
}
