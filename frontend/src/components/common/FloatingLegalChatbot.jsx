import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Scale, X, Send, Sparkles, Tag, CheckCircle2, ArrowRight } from 'lucide-react';
import axiosInstance from '../../services/axiosInstance';

const QUICK_PROMPTS = [
  'Someone copied my brand logo',
  'Landlord not returning deposit',
  'Police refused my FIR',
  'Employer unpaid salary',
];

const BUTTON_SIZE = 70;
const VIEWPORT_PADDING = 16;

const clampPosition = (x, y) => {
  if (typeof window === 'undefined') return { x: 20, y: 20 };
  const maxX = Math.max(VIEWPORT_PADDING, window.innerWidth - BUTTON_SIZE - VIEWPORT_PADDING);
  const maxY = Math.max(VIEWPORT_PADDING, window.innerHeight - BUTTON_SIZE - VIEWPORT_PADDING);
  return {
    x: Math.min(Math.max(VIEWPORT_PADDING, x), maxX),
    y: Math.min(Math.max(VIEWPORT_PADDING, y), maxY),
  };
};

const FloatingLegalChatbot = () => {
  const [open, setOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [position, setPosition] = useState(() => {
    if (typeof window === 'undefined') return { x: 20, y: 20 };
    return clampPosition(
      window.innerWidth - BUTTON_SIZE - 24,
      window.innerHeight - BUTTON_SIZE - 24
    );
  });
  const dragRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
  });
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
        {
          role: 'assistant',
          text: data?.reply || 'Here is your legal breakdown.',
          analysis: data?.analysis || null,
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: err?.message || 'Unable to process right now. Please try again.',
          analysis: null,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const handleResize = () => {
      setPosition((prev) => clampPosition(prev.x, prev.y));
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handlePointerDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    dragRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      origX: position.x,
      origY: position.y,
    };

    const handlePointerMove = (moveEvent) => {
      if (!dragRef.current.active) return;
      const dx = moveEvent.clientX - dragRef.current.startX;
      const dy = moveEvent.clientY - dragRef.current.startY;
      if (Math.hypot(dx, dy) > 5) {
        dragRef.current.moved = true;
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

  const handleLauncherClick = () => {
    if (dragRef.current.moved) {
      dragRef.current.moved = false;
      return;
    }
    setOpen(true);
  };

  if (dismissed) return null;

  const vw = typeof window !== 'undefined' ? window.innerWidth : 1200;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800;
  const drawerWidth = Math.min(400, vw * 0.92);
  const drawerHeight = Math.min(540, vh - 32);
  const drawerLeft = Math.min(
    Math.max(VIEWPORT_PADDING, position.x + BUTTON_SIZE - drawerWidth),
    Math.max(VIEWPORT_PADDING, vw - drawerWidth - VIEWPORT_PADDING)
  );
  const drawerTop = Math.min(
    Math.max(VIEWPORT_PADDING, position.y + BUTTON_SIZE - drawerHeight),
    Math.max(VIEWPORT_PADDING, vh - drawerHeight - VIEWPORT_PADDING)
  );

  return (
    <>
      {!open ? (
        <div
          style={{ left: `${position.x}px`, top: `${position.y}px` }}
          className="fixed z-[90] select-none touch-none"
        >
          <div className="relative group">
            <button
              type="button"
              onPointerDown={handlePointerDown}
              onClick={handleLauncherClick}
              title="Ask LegalGuruji AI (Drag to move)"
              aria-label="Open LegalGuruji AI Chatbot"
              className="w-[70px] h-[70px] rounded-full bg-white border-2 border-amber-500 shadow-[0_0_24px_rgba(245,158,11,0.45)] hover:shadow-[0_0_28px_rgba(245,158,11,0.65)] flex items-center justify-center cursor-grab active:cursor-grabbing transition-transform hover:scale-105 focus:outline-none"
            >
              <div className="w-11 h-11 rounded-xl bg-amber-500 flex items-center justify-center text-slate-950 shadow-sm pointer-events-none">
                <Scale className="w-6 h-6 stroke-[2.2]" />
              </div>
            </button>
            <button
              type="button"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                setDismissed(true);
              }}
              aria-label="Close LegalGuruji AI launcher"
              className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 border-2 border-white shadow-md flex items-center justify-center transition-transform hover:scale-110"
            >
              <X className="w-3.5 h-3.5 stroke-[2.75]" />
            </button>
          </div>
        </div>
      ) : (
        <div
          style={{ left: `${drawerLeft}px`, top: `${drawerTop}px`, width: `${drawerWidth}px`, height: `${drawerHeight}px` }}
          className="fixed z-[90] rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl flex flex-col overflow-hidden text-slate-100"
        >
          {/* Header */}
          <div className="px-4 py-3 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
                <Scale className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                  LegalGuruji Layman AI <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                </h4>
                <p className="text-[10px] text-slate-400">Issue Classifier • 36 Indian Law Domains</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              aria-label="Close chatbot"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Quick prompts */}
          <div className="px-3 py-2 bg-slate-950/60 border-b border-slate-800 flex flex-wrap gap-1.5">
            {QUICK_PROMPTS.map((qp) => (
              <button
                key={qp}
                type="button"
                onClick={() => sendMessage(qp)}
                className="text-[10px] px-2 py-1 rounded-full bg-slate-900 border border-slate-700 hover:border-amber-500 text-slate-300 hover:text-amber-300 transition"
              >
                {qp}
              </button>
            ))}
          </div>

          {/* Messages */}
          <div className="flex-1 p-3.5 space-y-3 overflow-y-auto text-xs">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[88%] rounded-2xl p-3 space-y-2 ${
                    m.role === 'user'
                      ? 'bg-amber-500 text-slate-950 font-semibold'
                      : 'bg-slate-800 border border-slate-700 text-slate-200'
                  }`}
                >
                  {m.analysis ? (
                    <div className="space-y-2.5">
                      <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 font-bold text-[11px]">
                        <Tag className="w-3 h-3" />
                        {m.analysis.classification?.primary_category?.name} (
                        {m.analysis.classification?.confidence_percent}%)
                      </div>
                      <p className="leading-relaxed text-slate-200">{m.analysis.layman_explanation}</p>
                      {m.analysis.plan_of_action?.length > 0 && (
                        <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-700 space-y-1">
                          <div className="text-[10px] font-bold uppercase text-emerald-400 flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" /> Plan of Action
                          </div>
                          <ol className="list-decimal pl-4 space-y-1 text-[11px] text-slate-300">
                            {m.analysis.plan_of_action.map((s, i) => (
                              <li key={i}>{s}</li>
                            ))}
                          </ol>
                        </div>
                      )}
                      <Link
                        to="/legal-help"
                        onClick={() => setOpen(false)}
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-400 hover:underline pt-1"
                      >
                        Raise Issue to a Lawyer <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  ) : (
                    <p className="leading-relaxed whitespace-pre-line">{m.text}</p>
                  )}
                </div>
              </div>
            ))}
            {loading && <p className="text-[11px] text-slate-400 italic">Classifying your legal issue...</p>}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="p-3 bg-slate-950 border-t border-slate-800 flex gap-2"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Describe your legal issue..."
              className="flex-1 px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 font-bold text-xs flex items-center gap-1"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};

export default FloatingLegalChatbot;
