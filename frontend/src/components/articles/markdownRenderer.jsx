import React from 'react';

export const renderFormattedLine = (line, idx) => {
  const trimmed = line.trim();
  if (!trimmed) return <div key={idx} className="h-2" />;

  if (trimmed.startsWith('## ')) {
    return (
      <h2 key={idx} className="text-xl font-bold text-amber-400 font-serif pt-4 pb-1 border-b border-slate-800">
        {trimmed.replace(/^##\s+/, '')}
      </h2>
    );
  }
  if (trimmed.startsWith('### ')) {
    return (
      <h3 key={idx} className="text-lg font-bold text-white font-serif pt-3">
        {trimmed.replace(/^###\s+/, '')}
      </h3>
    );
  }

  const parts = trimmed.split(/(\*\*[^*]+\*\*)/g);
  const formatted = parts.map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? (
      <strong key={i} className="text-white font-semibold">{part.slice(2, -2)}</strong>
    ) : (
      <span key={i}>{part}</span>
    )
  );

  if (trimmed.startsWith('- ') || trimmed.startsWith('• ')) {
    return (
      <div key={idx} className="flex items-start gap-2.5 pl-2">
        <span className="text-amber-400 mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
        <p className="text-slate-200 leading-relaxed">
          {formatted.map((el, i) =>
            i === 0 && typeof el.props.children === 'string'
              ? <span key={i}>{el.props.children.replace(/^[-•]\s+/, '')}</span>
              : el
          )}
        </p>
      </div>
    );
  }

  return <p key={idx} className="text-slate-200 leading-relaxed">{formatted}</p>;
};
