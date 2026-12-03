import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bot, X, Send, Sparkles, Tag, CheckCircle2, ArrowRight } from 'lucide-react';
import axiosInstance from '../../services/axiosInstance';

const QUICK_PROMPTS = [
  'Someone copied my brand logo',
  'Landlord not returning deposit',
  'Police refused my FIR',
  'Employer unpaid salary',
];

const FloatingLegalChatbot = () => {
  const [open, setOpen] = useState(false);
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

  return (
    <div className="fixed bottom-5 right-5 z-[90]">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-2.5 px-4 py-3 rounded-full bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-bold text-xs sm:text-sm shadow-2xl shadow-amber-500/30 border border-amber-300 transition-transform hover:scale-105"
        >
          <Bot className="w-5 h-5" />
          <span>Ask LegalGuruji AI</span>
        </button>
      ) : (
        <div className="w-[92vw] sm:w-[400px] h-[540px] rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl flex flex-col overflow-hidden text-slate-100">
          {/* Header */}
          <div className="px-4 py-3 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
                <Bot className="w-4 h-4" />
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
    </div>
  );
};

export default FloatingLegalChatbot;
