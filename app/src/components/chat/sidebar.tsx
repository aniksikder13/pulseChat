'use client';

import { Conversation, User } from '../../types/chat';
import { Search, Plus, Users, LogOut, Loader2, AlertCircle } from 'lucide-react';

interface SidebarProps {
  currentUser: User;
  conversations: Conversation[];
  activeConvId: string | null;
  loading: boolean;
  error: string;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectConversation: (id: string) => void;
  onOpenModal: () => void;
  onLogout: () => void;
  onRetry: () => void;
}

export default function Sidebar({
  currentUser,
  conversations,
  activeConvId,
  loading,
  error,
  searchQuery,
  onSearchChange,
  onSelectConversation,
  onOpenModal,
  onLogout,
  onRetry,
}: SidebarProps) {
  const getConversationTitle = (conv: Conversation) => {
    if (conv.isGroup) return conv.name || 'Group Conversation';
    const otherParticipant = conv.participants.find((p) => p.id !== currentUser.id);
    return otherParticipant?.name || otherParticipant?.phone || 'Direct Chat';
  };

  const filtered = conversations.filter((c) =>
    getConversationTitle(c).toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <aside className="w-full md:w-80 lg:w-96 border-r border-zinc-800/80 bg-zinc-900/40 backdrop-blur-xl flex flex-col h-full">
      {/* Profile Bar */}
      <div className="p-4 border-b border-zinc-800/70 flex items-center justify-between">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-violet-600 flex items-center justify-center font-bold text-white shadow-md flex-shrink-0">
            {currentUser.name.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <h2 className="text-sm font-semibold truncate text-zinc-100">{currentUser.name}</h2>
            <p className="text-xs text-zinc-400 truncate">{currentUser.phone}</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <button
            onClick={onOpenModal}
            className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 transition"
            title="Start Conversation"
          >
            <Plus className="w-4 h-4" />
          </button>
          <button
            onClick={onLogout}
            className="p-2 rounded-xl bg-zinc-800 hover:bg-rose-950/60 text-zinc-400 hover:text-rose-400 transition"
            title="Sign Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Search Field */}
      <div className="p-3">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            placeholder="Search conversations..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-zinc-950/80 border border-zinc-800 rounded-xl text-xs text-zinc-200 placeholder-zinc-500 outline-none focus:border-indigo-500 transition"
          />
        </div>
      </div>

      {/* List Feed */}
      <div className="flex-1 overflow-y-auto px-2 space-y-1">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-2 text-zinc-500 text-xs">
            <Loader2 className="w-5 h-5 animate-spin" /> Loading channels...
          </div>
        ) : error ? (
          <div className="p-4 text-xs text-rose-400 bg-rose-500/10 rounded-xl m-2 border border-rose-500/20 text-center">
            <AlertCircle className="w-4 h-4 mx-auto mb-1" />
            {error}
            <button onClick={onRetry} className="block mx-auto mt-2 underline text-indigo-400">
              Retry
            </button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16 text-zinc-500 text-xs">No conversations found.</div>
        ) : (
          filtered.map((conv) => {
            const title = getConversationTitle(conv);
            const isSelected = activeConvId === conv.id;
            return (
              <div
                key={conv.id}
                onClick={() => onSelectConversation(conv.id)}
                className={`p-3 rounded-2xl cursor-pointer flex items-center gap-3 transition ${
                  isSelected ? 'bg-zinc-800/90 border border-zinc-700/60 shadow-sm' : 'hover:bg-zinc-900/50'
                }`}
              >
                <div className="w-11 h-11 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center font-medium text-sm flex-shrink-0">
                  {conv.isGroup ? <Users className="w-5 h-5 text-indigo-400" /> : title.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center mb-0.5">
                    <span className="text-sm font-medium text-zinc-200 truncate">{title}</span>
                    {conv.lastMessage?.createdAt && (
                      <span className="text-[10px] text-zinc-500 flex-shrink-0">
                        {new Date(conv.lastMessage.createdAt).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-zinc-400 truncate">
                    {conv.lastMessage?.text || 'No messages yet'}
                  </p>
                </div>
              </div>
            );
          })
        )}
      </div>
    </aside>
  );
}