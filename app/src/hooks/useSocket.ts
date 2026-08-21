import { useEffect, useRef, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import { Message, Conversation } from '../types/chat';

const SOCKET_HOST = 'https://frontend-task-chatapp.onrender.com';

interface UseSocketProps {
  token: string | null;
  onNewMessage: (msg: Message) => void;
  onConversationUpdated: (conv: Conversation) => void;
}

export function useSocket({ token, onNewMessage, onConversationUpdated }: UseSocketProps) {
  const socketRef = useRef<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    if (!token) return;

    const socket = io(SOCKET_HOST, {
      auth: { token },
      transports: ['websocket', 'polling'],
      reconnectionAttempts: 10,
      reconnectionDelay: 2000,
    });

    socketRef.current = socket;

    socket.on('connect', () => setIsConnected(true));
    socket.on('disconnect', () => setIsConnected(false));
    socket.on('message:new', (message: Message) => onNewMessage(message));
    socket.on('conversation:updated', (conv: Conversation) => onConversationUpdated(conv));

    return () => {
      socket.disconnect();
    };
  }, [token, onNewMessage, onConversationUpdated]);

  const emitSendMessage = (conversationId: string, text: string) => {
    if (socketRef.current && socketRef.current.connected) {
      socketRef.current.emit('message:send', { conversationId, text });
      return true;
    }
    return false;
  };

  return { isConnected, emitSendMessage };
}