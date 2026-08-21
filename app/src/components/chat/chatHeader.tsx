'use client';

import { Conversation, User } from '../../types/chat';
import { ArrowLeft, Users, Wifi, WifiOff } from 'lucide-react';

interface ChatHeaderProps {
  conversation: Conversation;
  currentUser: User;
  isConnected: boolean;
  onBack: () => void;
}

export default function ChatHeader({ conversation, currentUser, isConnected, onBack }: ChatHeaderProps) {
  const title = conversation.isGroup
    ? conversation.name || 'Group Conversation'
    : conversation.participants.find((p) => p.id !== currentUser.id)?.name || 'Direct Chat';

  return (
    <header className="h-16 px-4 md:px-6 border-b border-zinc-800/80 bg-zinc-900/30 backdrop-blur-md flex items-center justify-between z-10 flex-shrink-0">
      <div className="flex items-center gap-3 min-w-0">
        <button onClick={onBack} className="md:hidden p-1.5 -ml-1 text-zinc-400 hover:text-white">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="w-9 h-9 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center font-bold text-xs flex-shrink-0">
          {conversation.isGroup ? <Users className="w-4 h-4 text-indigo-400" /> : title.charAt(0).toUpperCase()}
        </div>
        <div className="min-w-0">
          <h3 className="text-sm font-semibold truncate text-zinc-100">{title}</h3>
          <div className="flex items-center gap-2 text-[11px]">
            {isConnected ? (
              <span className="text-emerald-400 flex items-center gap-1 font-medium">
                <Wifi className="w-3 h-3" /> Socket Connected
              </span>
            ) : (
              <span className="text-amber-400 flex items-center gap-1 font-medium">
                <WifiOff className="w-3 h-3" /> Reconnecting
              </span>
            )}
            {conversation.isGroup && (
              <span className="text-zinc-500 font-normal">
                ({conversation.participants.length} participants)
              </span>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}