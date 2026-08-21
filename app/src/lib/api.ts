import { Conversation, Message, User } from '../types/chat';

const REST_BASE = 'https://frontend-task-chatapp.onrender.com/api';

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const token = typeof window !== 'undefined' ? localStorage.getItem('pulse_token') : null;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  const res = await fetch(`${REST_BASE}${endpoint}`, {
    ...options,
    headers: { ...headers, ...options.headers },
  });

  if (!res.ok) {
    const errorBody = await res.json().catch(() => ({}));
    throw new Error(errorBody.message || `Request failed with status ${res.status}`);
  }

  return res.json();
}

export const api = {
  login: (phone: string, name: string) =>
    request<{ token: string; user: User }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ phone, name }),
    }),

  getMe: () => request<User>('/auth/me'),

  searchUsers: (query: string) =>
    request<User[]>(`/users/search?q=${encodeURIComponent(query)}`),

  getConversations: () => request<Conversation[]>('/conversations'),

  startDirectConversation: (userId: string) =>
    request<Conversation>('/conversations', {
      method: 'POST',
      body: JSON.stringify({ userId }),
    }),

  createGroupConversation: (name: string, participantIds: string[]) =>
    request<Conversation>('/conversations/group', {
      method: 'POST',
      body: JSON.stringify({ name, participantIds }),
    }),

  getMessages: (conversationId: string, limit = 50, before?: string) => {
    const params = new URLSearchParams({ limit: String(limit) });
    if (before) params.append('before', before);
    return request<Message[]>(`/conversations/${conversationId}/messages?${params.toString()}`);
  },

  sendMessage: (conversationId: string, text: string) =>
    request<Message>('/messages', {
      method: 'POST',
      body: JSON.stringify({ conversationId, text }),
    }),
};