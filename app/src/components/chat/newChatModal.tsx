'use client';

import React, { useState, useEffect } from 'react';
import { api } from '../../lib/api';
import { User } from '../../types/chat';
import { X, Loader2, UserCheck } from 'lucide-react';

interface NewChatModalProps {
  isOpen: boolean;
  currentUserId: string;
  onClose: () => void;
  onConversationCreated: () => void;
}

export default function NewChatModal({ isOpen, currentUserId, onClose, onConversationCreated }: NewChatModalProps) {
  const [isGroupMode, setIsGroupMode] = useState(false);
  const [groupName, setGroupName] = useState('');
  const [userQuery, setUserQuery] = useState('');
  const [searchResults, setSearchResults] = useState<User[]>([]);
  const [selectedUserIds, setSelectedUserIds] = useState<string[]>([]);
  const [searching, setSearching] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!userQuery.trim()) {
      setSearchResults([]);
      return;
    }
    const timer = setTimeout(async () => {
      try {
        setSearching(true);
        const results = await api.searchUsers(userQuery);
        setSearchResults(results.filter((u) => u.id !== currentUserId));
      } catch (err) {
        console.error('Search error:', err);
      } finally {
        setSearching(false);
      }
    }, 250);
    return () => clearTimeout(timer);
  }, [userQuery, currentUserId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedUserIds.length === 0) return;

    setSubmitting(true);
    try {
      if (isGroupMode) {
        if (!groupName.trim()) return;
        await api.createGroupConversation(groupName.trim(), selectedUserIds);
      } else {
        await api.startDirectConversation(selectedUserIds[0]);
      }
      onConversationCreated();
      onClose();
    } catch (err: any) {
      alert(err.message || 'Failed to create conversation');
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl w-full max-w-sm shadow-2xl relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-zinc-500 hover:text-zinc-300">
          <X className="w-4 h-4" />
        </button>
        <h3 className="text-base font-semibold text-zinc-100 mb-4">Start Conversation</h3>

        <div className="flex bg-zinc-950 p-1 rounded-xl mb-4 text-xs font-medium border border-zinc-800">
          <button
            type="button"
            onClick={() => {
              setIsGroupMode(false);
              setSelectedUserIds([]);
            }}
            className={`flex-1 py-1.5 rounded-lg transition ${
              !isGroupMode ? 'bg-indigo-600 text-white' : 'text-zinc-400'
            }`}
          >
            Direct (1-to-1)
          </button>
          <button
            type="button"
            onClick={() => {
              setIsGroupMode(true);
              setSelectedUserIds([]);
            }}
            className={`flex-1 py-1.5 rounded-lg transition ${
              isGroupMode ? 'bg-indigo-600 text-white' : 'text-zinc-400'
            }`}
          >
            Group Chat
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          {isGroupMode && (
            <div>
              <label className="text-xs text-zinc-400 block mb-1">Group Name</label>
              <input
                type="text"
                placeholder="e.g. Core Engineering"
                value={groupName}
                onChange={(e) => setGroupName(e.target.value)}
                className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-xl text-sm text-zinc-100 outline-none focus:border-indigo-500"
              />
            </div>
          )}

          <div>
            <label className="text-xs text-zinc-400 block mb-1">Search Users by Name or Phone</label>
            <input
              type="text"
              placeholder="Search by name or number..."
              value={userQuery}
              onChange={(e) => setUserQuery(e.target.value)}
              className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-xl text-sm text-zinc-100 outline-none focus:border-indigo-500"
            />
          </div>

          <div className="max-h-40 overflow-y-auto space-y-1.5">
            {searching ? (
              <div className="text-center py-3 text-xs text-zinc-500">
                <Loader2 className="w-4 h-4 animate-spin mx-auto mb-1" /> Searching directory...
              </div>
            ) : searchResults.length === 0 && userQuery ? (
              <div className="text-center py-3 text-xs text-zinc-500">No users found.</div>
            ) : (
              searchResults.map((u) => {
                const isSelected = selectedUserIds.includes(u.id);
                return (
                  <div
                    key={u.id}
                    onClick={() => {
                      if (isGroupMode) {
                        setSelectedUserIds((prev) =>
                          isSelected ? prev.filter((id) => id !== u.id) : [...prev, u.id]
                        );
                      } else {
                        setSelectedUserIds([u.id]);
                      }
                    }}
                    className={`p-2 rounded-xl text-xs flex items-center justify-between cursor-pointer border transition ${
                      isSelected
                        ? 'bg-indigo-600/20 border-indigo-500 text-white'
                        : 'bg-zinc-950 border-zinc-800 text-zinc-300'
                    }`}
                  >
                    <div>
                      <p className="font-semibold">{u.name}</p>
                      <p className="text-[11px] text-zinc-500">{u.phone}</p>
                    </div>
                    {isSelected && <UserCheck className="w-4 h-4 text-indigo-400" />}
                  </div>
                );
              })
            )}
          </div>

          <button
            type="submit"
            disabled={selectedUserIds.length === 0 || (isGroupMode && !groupName.trim()) || submitting}
            className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white font-medium text-xs rounded-xl transition mt-2 flex items-center justify-center gap-1.5"
          >
            {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Create & Open'}
          </button>
        </form>
      </div>
    </div>
  );
}