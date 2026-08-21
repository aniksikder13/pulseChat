import { useEffect, useRef, useState, useCallback } from 'react';

export function useChatScroll<T>(dep: T[]) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showScrollBottom, setShowScrollBottom] = useState(false);
  const [unreadWhileScrolled, setUnreadWhileScrolled] = useState(0);
  const isAtBottomRef = useRef(true);

  const checkIfAtBottom = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return true;
    return el.scrollHeight - el.scrollTop - el.clientHeight <= 80;
  }, []);

  const handleScroll = () => {
    const atBottom = checkIfAtBottom();
    isAtBottomRef.current = atBottom;
    setShowScrollBottom(!atBottom);
    if (atBottom) {
      setUnreadWhileScrolled(0);
    }
  };

  const scrollToBottom = (behavior: ScrollBehavior = 'smooth') => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior });
      setUnreadWhileScrolled(0);
      setShowScrollBottom(false);
    }
  };

  useEffect(() => {
    if (isAtBottomRef.current) {
      scrollToBottom('smooth');
    } else {
      setUnreadWhileScrolled((prev) => prev + 1);
    }
  }, [dep]);

  return { scrollRef, showScrollBottom, unreadWhileScrolled, scrollToBottom, handleScroll };
}