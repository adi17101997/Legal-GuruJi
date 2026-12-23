import React, { useState, useEffect, useRef } from 'react';
import axiosInstance from '../../services/axiosInstance';
import ChatbotLauncher from './ChatbotLauncher';
import ChatbotDrawer from './ChatbotDrawer';

const BUTTON_SIZE = 70;
const VIEWPORT_PADDING = 16;
const MIN_TOP = 88;

const clampPosition = (x, y) => {
  if (typeof window === 'undefined') return { x: 20, y: 120 };
  const maxX = Math.max(VIEWPORT_PADDING, window.innerWidth - BUTTON_SIZE - VIEWPORT_PADDING);
  const maxY = Math.max(MIN_TOP, window.innerHeight - BUTTON_SIZE - VIEWPORT_PADDING);
  return {
    x: Math.min(Math.max(VIEWPORT_PADDING, x), maxX),
    y: Math.min(Math.max(MIN_TOP, y), maxY),
  };
};

const getDefaultBottomRight = () =>
  typeof window === 'undefined'
    ? { x: 20, y: 120 }
    : clampPosition(window.innerWidth - BUTTON_SIZE - 20, window.innerHeight - BUTTON_SIZE - 20);

const FloatingLegalChatbot = () => {
  const [open, setOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [position, setPosition] = useState(getDefaultBottomRight);
  const hasDraggedRef = useRef(false);
  const dragRef = useRef({ active: false, moved: false, startX: 0, startY: 0, origX: 0, origY: 0 });
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Hi! Tell me your legal problem in simple everyday words. I will identify the exact Indian law category, explain your rights, and give you a Plan of Action.',
      analysis: null,
    },
  ]);

  const sendMessage = async (override = null) => {
    const q = (override ?? input).trim();
    if (!q || loading) return;
    setMessages((prev) => [...prev, { role: 'user', text: q }]);
    if (!override) setInput('');
    setLoading(true);
    try {
      const res = await axiosInstance.post('/assistant/chat', { message: q });
      const data = res?.data;
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: data?.reply || 'Here is your legal breakdown.', analysis: data?.analysis || null },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: err?.message || 'Unable to process right now. Please try again.', analysis: null },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const onResize = () =>
      setPosition((prev) => (hasDraggedRef.current ? clampPosition(prev.x, prev.y) : getDefaultBottomRight()));
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handlePointerDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    dragRef.current = { active: true, moved: false, startX: e.clientX, startY: e.clientY, origX: position.x, origY: position.y };

    const handlePointerMove = (moveEvent) => {
      if (!dragRef.current.active) return;
      const dx = moveEvent.clientX - dragRef.current.startX;
      const dy = moveEvent.clientY - dragRef.current.startY;
      if (Math.hypot(dx, dy) > 5) {
        dragRef.current.moved = true;
        hasDraggedRef.current = true;
      }
      setPosition(clampPosition(dragRef.current.origX + dx, dragRef.current.origY + dy));
    };

    const handlePointerUp = () => {
      dragRef.current.active = false;
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
  };

  if (dismissed) return null;

  const vw = typeof window !== 'undefined' ? window.innerWidth : 1200;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800;
  const drawerWidth = Math.min(400, vw * 0.92);
  const drawerHeight = Math.min(540, vh - 32);
  const drawerStyle = {
    left: `${Math.min(Math.max(VIEWPORT_PADDING, position.x + BUTTON_SIZE - drawerWidth), Math.max(VIEWPORT_PADDING, vw - drawerWidth - VIEWPORT_PADDING))}px`,
    top: `${Math.min(Math.max(VIEWPORT_PADDING, position.y + BUTTON_SIZE - drawerHeight), Math.max(VIEWPORT_PADDING, vh - drawerHeight - VIEWPORT_PADDING))}px`,
    width: `${drawerWidth}px`,
    height: `${drawerHeight}px`,
  };

  return !open ? (
    <ChatbotLauncher
      position={position}
      onPointerDown={handlePointerDown}
      onClick={() => {
        if (dragRef.current.moved) {
          dragRef.current.moved = false;
          return;
        }
        setOpen(true);
      }}
      onDismiss={() => setDismissed(true)}
    />
  ) : (
    <ChatbotDrawer
      style={drawerStyle}
      messages={messages}
      loading={loading}
      input={input}
      setInput={setInput}
      onSend={sendMessage}
      onClose={() => setOpen(false)}
    />
  );
};

export default FloatingLegalChatbot;
