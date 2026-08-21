'use client';

import React from 'react';
import { Message, User } from '../../types/chat';
import  MessageBubble  from './messageBubble';
import { ArrowDown, Loader2 } from 'lucide-react';

interface MessageListProps {
  messages: Message[];
  currentUser: User;
  isGroup: boolean;
  loading: boolean;
  scrollRef: React.RefObject<HTMLDivElement | null>;
  showScrollBottom: boolean;
  unreadCount: number;
  onScroll: () => void;
  onScrollToBottom: () => void;
}

export default function MessageList({
  messages,
  currentUser,
  isGroup,
  loading,
  scrollRef,
  showScrollBottom,
  unreadCount,
  onScroll,
  onScrollToBottom,
}: MessageListProps) {
  return (
    <div className="flex-1 relative overflow-hidden">
      <div
        ref={scrollRef}
        onScroll={onScroll}
        className="h-full overflow-y-auto p-4 md:p-6 space-y-4 scroll-smooth"
      >
        {loading ? (
          <div className="flex flex-col items-center justify-center h-full text-zinc-500 text-xs gap-2">
            <Loader2 className="w-5 h-5 animate-spin" /> Loading history...
          </div>
        ) : messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-zinc-500 text-xs">
            No messages yet. Send the first message!
          </div>
        ) : (
          messages.map((msg) => (
            <MessageBubble
              key={msg.id}
              message={msg}
              isOutgoing={msg.senderId === currentUser.id}
              isGroup={isGroup}
            />
          ))
        )}
      </div>

      {showScrollBottom && (
        <button
          onClick={onScrollToBottom}
          className="absolute bottom-4 right-6 bg-indigo-600 hover:bg-indigo-500 text-white px-3.5 py-1.5 rounded-full text-xs font-semibold shadow-xl flex items-center gap-1.5 transition"
        >
          <ArrowDown className="w-3.5 h-3.5" />
          {unreadCount > 0 ? `${unreadCount} New Messages` : 'Jump to latest'}
        </button>
      )}
    </div>
  );
}