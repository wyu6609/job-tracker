const API_BASE_URL = 'http://localhost:8080/api';

export const todoService = {
  getAllTodos: async () => {
    const res = await fetch(`${API_BASE_URL}/todos`);
    if (!res.ok) throw new Error('Failed to fetch todos');
    return res.json();
  },

  createTodo: async (todo) => {
    const res = await fetch(`${API_BASE_URL}/todos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(todo),
    });
    if (!res.ok) throw new Error('Failed to create todo');
    return res.json();
  },

  toggleTodo: async (id) => {
    const res = await fetch(`${API_BASE_URL}/todos/${id}/toggle`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
    });
    if (!res.ok) throw new Error('Failed to toggle todo');
    return res.json();
  },

  updateTodo: async (id, todo) => {
    const res = await fetch(`${API_BASE_URL}/todos/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(todo),
    });
    if (!res.ok) throw new Error('Failed to update todo');
    return res.json();
  },

  deleteTodo: async (id) => {
    const res = await fetch(`${API_BASE_URL}/todos/${id}`, {
      method: 'DELETE',
    });
    if (!res.ok) throw new Error('Failed to delete todo');
    return res.json();
  },
};
