import React, { useState } from 'react';
import { Bot, Send, Sparkles } from 'lucide-react';
import axiosInstance from '../../services/axiosInstance';
import Card from '../common/Card';
import Badge from '../common/Badge';
import Button from '../common/Button';
import AssistantAnalysisCard from './AssistantAnalysisCard';

const SAMPLE_PROMPTS = [
  'Someone copied my brand name and logo',
  'My landlord is not returning my security deposit',
  'Police refused to register my FIR',
  'Employer fired me without paying 3 months salary',
  'Cheque given by my client bounced',
  'My husband is demanding dowry and threatening me',
];

const LegalAssistantChat = () => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Hello! Describe your legal problem in simple, everyday language. I will classify which Indian law category it falls under (Criminal, Constitutional, IPR, Family, Property, Labour, Consumer, Cyber, etc.), explain your legal rights, and give you a clear step-by-step Plan of Action.',
      analysis: null,
    },
  ]);

  const sendMessage = async (textOverride = null) => {
    const query = (textOverride ?? input).trim();
    if (!query || loading) return;

    setMessages((prev) => [...prev, { role: 'user', text: query }]);
    if (!textOverride) setInput('');
    setLoading(true);

    try {
      const res = await axiosInstance.post('/assistant/chat', { message: query });
      const data = res?.data;
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: data?.reply || 'Here is the legal breakdown for your issue.',
          analysis: data?.analysis || null,
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: err?.message || 'Unable to analyze your issue right now. Please try again.',
          analysis: null,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="p-0 overflow-hidden border border-amber-500/30 shadow-xl">
      <div className="bg-gradient-to-r from-navy-900 via-slate-900 to-navy-900 px-6 py-4 flex items-center justify-between border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
              LegalGuruji Layman Assistant &amp; Issue Classifier
              <Sparkles className="w-4 h-4 text-amber-400" />
            </h2>
            <p className="text-[11px] text-slate-300">
              Ask in plain language • Identifies exact Law Category, Legalities &amp; Plan of Action
            </p>
          </div>
        </div>
        <Badge variant="gold" size="xs">36 Domains</Badge>
      </div>

      <div className="px-5 py-3 bg-slate-50 dark:bg-slate-900/90 border-b border-slate-200 dark:border-slate-800 flex flex-wrap gap-2">
        <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 self-center mr-1">Try asking:</span>
        {SAMPLE_PROMPTS.map((sample) => (
          <button
            key={sample}
            type="button"
            onClick={() => sendMessage(sample)}
            className="text-[11px] px-2.5 py-1 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-amber-500 text-slate-700 dark:text-slate-200 hover:text-navy-900 dark:hover:text-amber-300 transition cursor-pointer"
          >
            {sample}
          </button>
        ))}
      </div>

      <div className="p-5 space-y-4 max-h-[460px] overflow-y-auto bg-slate-50/50 dark:bg-slate-950/70">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-3xl rounded-2xl p-4 text-xs sm:text-sm space-y-3 ${
                msg.role === 'user'
                  ? 'bg-amber-500 text-slate-950 font-medium shadow-md'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 shadow-sm'
              }`}
            >
              {msg.analysis ? (
                <AssistantAnalysisCard analysis={msg.analysis} />
              ) : (
                <p className="leading-relaxed whitespace-pre-line">{msg.text}</p>
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div className="text-xs text-slate-500 italic px-2">
            Analyzing your legal issue across 36 Indian law domains...
          </div>
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage();
        }}
        className="p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Describe your problem in plain language (e.g. 'My landlord is not returning my deposit')..."
          className="flex-1 px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500"
        />
        <Button type="submit" variant="gold" size="sm" disabled={loading || !input.trim()}>
          <Send className="w-4 h-4 mr-1" /> Ask
        </Button>
      </form>
    </Card>
  );
};

export default LegalAssistantChat;
