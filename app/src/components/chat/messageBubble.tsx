'use client';

import { Message } from '../../types/chat';

interface MessageBubbleProps {
  message: Message;
  isOutgoing: boolean;
  isGroup: boolean;
}

export default function MessageBubble({ message, isOutgoing, isGroup }: MessageBubbleProps) {
  return (
    <div className={`flex items-end gap-2 ${isOutgoing ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[85%] sm:max-w-md px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
          isOutgoing
            ? 'bg-gradient-to-br from-indigo-600 to-violet-600 text-white rounded-br-sm shadow-md'
            : 'bg-zinc-900 border border-zinc-800 text-zinc-100 rounded-bl-sm'
        }`}
      >
        {!isOutgoing && isGroup && message.sender?.name && (
          <p className="text-[10px] font-semibold text-indigo-400 mb-0.5">{message.sender.name}</p>
        )}
        <p className="break-words">{message.text}</p>
        <div
          className={`flex items-center justify-end gap-1 mt-1 text-[10px] ${
            isOutgoing ? 'text-indigo-200' : 'text-zinc-500'
          }`}
        >
          <span>
            {new Date(message.createdAt).toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
            })}
          </span>
        </div>
      </div>
    </div>
  );
}