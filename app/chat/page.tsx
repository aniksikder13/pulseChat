'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '../src/lib/api';
import { useSocket } from '../src/hooks/useSocket';
import { useChatScroll } from '../src/hooks/useChatScroll';
import { Conversation, Message, User } from '../src/types/chat';
import Sidebar from '../src/components/chat/sidebar';
import ChatHeader from '../src/components/chat/chatHeader';
import MessageList from '../src/components/chat/messageList';
import MessageComposer from '../src/components/chat/messageComposer';
import NewChatModal from '../src/components/chat/newChatModal';
import {MessageSquare} from 'lucide-react';

export default function ChatDashboardPage() {
  const router = useRouter();
  const [token, setToken] = useState<string | null>(null);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConvId, setActiveConvId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [mobileView, setMobileView] = useState<'list' | 'chat'>('list');

  const [loadingConvs, setLoadingConvs] = useState(true);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [convError, setConvError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { scrollRef, showScrollBottom, unreadWhileScrolled, scrollToBottom, handleScroll } =
    useChatScroll(messages);

  useEffect(() => {
    const savedToken = localStorage.getItem('pulse_token');
    const savedUser = localStorage.getItem('pulse_user');
    if (!savedToken || !savedUser) {
      router.push('/login');
      return;
    }
    setToken(savedToken);
    setCurrentUser(JSON.parse(savedUser));
  }, [router]);

    const loadConversations = useCallback(async () => {
    try {
        setLoadingConvs(true);
        setConvError('');
        const res: any = await api.getConversations();

        // Safely extract the array regardless of response structure
        const rawList: Conversation[] = Array.isArray(res)
        ? res
        : Array.isArray(res?.conversations)
        ? res.conversations
        : Array.isArray(res?.data)
        ? res.data
        : [];

        setConversations(rawList);

        if (rawList.length > 0 && !activeConvId) {
        setActiveConvId(rawList[0].id);
        }
    } catch (err: any) {
        setConvError(err.message || 'Failed to load conversations');
        setConversations([]); // Always reset to an empty array on error
    } finally {
        setLoadingConvs(false);
    }
    }, [activeConvId]);

  useEffect(() => {
    if (token) {
      loadConversations();
    }
  }, [token, loadConversations]);

  useEffect(() => {
    if (!activeConvId || !token) return;

    let isMounted = true;
    setLoadingMessages(true);

    api
      .getMessages(activeConvId, 50)
      .then((history) => {
        if (isMounted) {
          setMessages(history);
          setLoadingMessages(false);
        }
      })
      .catch((err) => {
        console.error(err);
        if (isMounted) setLoadingMessages(false);
      });

    return () => {
      isMounted = false;
    };
  }, [activeConvId, token]);

  const handleIncomingMessage = useCallback(
    (newMsg: Message) => {
      if (newMsg.conversationId === activeConvId) {
        setMessages((prev) => (prev.some((m) => m.id === newMsg.id) ? prev : [...prev, newMsg]));
      }
      setConversations((prev) =>
        prev.map((c) =>
          c.id === newMsg.conversationId
            ? {
                ...c,
                lastMessage: {
                  id: newMsg.id,
                  text: newMsg.text,
                  senderId: newMsg.senderId,
                  createdAt: newMsg.createdAt,
                },
              }
            : c
        )
      );
    },
    [activeConvId]
  );

  const handleConversationUpdated = useCallback((updated: Conversation) => {
    setConversations((prev) => {
      const idx = prev.findIndex((c) => c.id === updated.id);
      if (idx !== -1) {
        const copy = [...prev];
        copy[idx] = updated;
        return copy;
      }
      return [updated, ...prev];
    });
  }, []);

  const { isConnected, emitSendMessage } = useSocket({
    token,
    onNewMessage: handleIncomingMessage,
    onConversationUpdated: handleConversationUpdated,
  });

  const handleSendMessage = async (text: string) => {
    if (!activeConvId) return;
    try {
      const created = await api.sendMessage(activeConvId, text);
      setMessages((prev) => (prev.some((m) => m.id === created.id) ? prev : [...prev, created]));
    } catch {
      emitSendMessage(activeConvId, text);
    }
  };

  const activeConv = conversations.find((c) => c.id === activeConvId);

  if (!currentUser) return null;

  return (
    <div className="flex h-[100dvh] w-full bg-zinc-950 text-zinc-100 antialiased overflow-hidden select-none">
      {/* Sidebar Component */}
      <div className={`h-full ${mobileView === 'chat' ? 'hidden md:flex' : 'flex w-full md:w-auto'}`}>
        <Sidebar
          currentUser={currentUser}
          conversations={conversations}
          activeConvId={activeConvId}
          loading={loadingConvs}
          error={convError}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSelectConversation={(id) => {
            setActiveConvId(id);
            setMobileView('chat');
          }}
          onOpenModal={() => setIsModalOpen(true)}
          onLogout={() => {
            localStorage.clear();
            router.push('/login');
          }}
          onRetry={loadConversations}
        />
      </div>

      {/* Main Messaging Panel */}
      <main className={`flex-1 flex flex-col bg-zinc-950 h-full min-w-0 ${mobileView === 'list' ? 'hidden md:flex' : 'flex'}`}>
        {activeConv ? (
          <>
            <ChatHeader
              conversation={activeConv}
              currentUser={currentUser}
              isConnected={isConnected}
              onBack={() => setMobileView('list')}
            />
            <MessageList
              messages={messages}
              currentUser={currentUser}
              isGroup={activeConv.isGroup}
              loading={loadingMessages}
              scrollRef={scrollRef}
              showScrollBottom={showScrollBottom}
              unreadCount={unreadWhileScrolled}
              onScroll={handleScroll}
              onScrollToBottom={() => scrollToBottom('smooth')}
            />
            <MessageComposer onSend={handleSendMessage} />
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-zinc-500 gap-2 p-6 text-center">
            <MessageSquare className="w-10 h-10 text-zinc-700" />
            <p className="text-xs">Select or initiate a conversation to start messaging</p>
          </div>
        )}

        <NewChatModal
          isOpen={isModalOpen}
          currentUserId={currentUser.id}
          onClose={() => setIsModalOpen(false)}
          onConversationCreated={() => {
            loadConversations();
            setMobileView('chat');
          }}
        />
      </main>
    </div>
  );
}