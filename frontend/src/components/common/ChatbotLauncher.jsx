import React from 'react';
import { Scale, X } from 'lucide-react';

const ChatbotLauncher = ({ position, onPointerDown, onClick, onDismiss }) => (
  <div
    style={{ left: `${position.x}px`, top: `${position.y}px` }}
    className="fixed z-[90] select-none touch-none"
  >
    <div className="relative group">
      <button
        type="button"
        onPointerDown={onPointerDown}
        onClick={onClick}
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
          onDismiss();
        }}
        aria-label="Close LegalGuruji AI launcher"
        className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 border-2 border-white shadow-md flex items-center justify-center transition-transform hover:scale-110"
      >
        <X className="w-3.5 h-3.5 stroke-[2.75]" />
      </button>
    </div>
  </div>
);

export default ChatbotLauncher;
