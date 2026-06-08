import { useAuth0 } from '@auth0/auth0-react';

const API_URL = import.meta.env.VITE_API_URL as string;

export interface ApiTodo {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  createdAt: string;
}

export interface CreateTodoPayload {
  title: string;
  description?: string;
  priority: 'low' | 'medium' | 'high';
}

export interface UpdateTodoPayload {
  title?: string;
  description?: string;
  completed?: boolean;
  priority?: 'low' | 'medium' | 'high';
}

export function useApi() {
  const { getAccessTokenSilently } = useAuth0();

  async function authFetch(endpoint: string, options: RequestInit = {}): Promise<Response> {
    const token = await getAccessTokenSilently();
    return fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
        Authorization: `Bearer ${token}`,
      },
    });
  }

  return {
    getTodos: () => authFetch('/api/todos'),
    createTodo: (payload: CreateTodoPayload) =>
      authFetch('/api/todos', { method: 'POST', body: JSON.stringify(payload) }),
    updateTodo: (id: string, payload: UpdateTodoPayload) =>
      authFetch(`/api/todos/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
    deleteTodo: (id: string) =>
      authFetch(`/api/todos/${id}`, { method: 'DELETE' }),
  };
}
