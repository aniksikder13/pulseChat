export interface User {
  id: string;
  name: string;
  phone: string;
  avatar?: string;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  sender?: {
    id: string;
    name: string;
  };
  text: string;
  createdAt: string;
}

export interface Conversation {
  id: string;
  name?: string;
  isGroup: boolean;
  admins?: string[];
  participants: User[];
  lastMessage?: {
    id?: string;
    text: string;
    senderId?: string;
    createdAt?: string;
  };
}