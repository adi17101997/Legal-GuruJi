import React from 'react';
import { X, ExternalLink } from 'lucide-react';

const DocumentPreviewModal = ({ preview, onClose }) => {
  if (!preview) return null;

  const isImage = preview.type?.startsWith('image/');
  const isPdf = preview.type === 'application/pdf' || preview.name?.toLowerCase().endsWith('.pdf');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4">
      <div className="w-full max-w-4xl bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 dark:border-slate-800">
          <div className="min-w-0">
            <h4 className="text-sm font-bold text-navy-900 dark:text-white truncate">{preview.name}</h4>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Secure Document Preview</p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={preview.url}
              target="_blank"
              rel="noreferrer"
              className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-navy-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center gap-1"
            >
              <ExternalLink className="w-3.5 h-3.5" /> Open Tab
            </a>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              aria-label="Close preview"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-slate-100 dark:bg-slate-950 p-4 overflow-auto flex items-center justify-center min-h-[60vh]">
          {isImage ? (
            <img src={preview.url} alt={preview.name} className="max-w-full max-h-[75vh] rounded-lg shadow object-contain" />
          ) : isPdf ? (
            <iframe src={preview.url} title={preview.name} className="w-full h-[72vh] rounded-lg border border-slate-200 dark:border-slate-800 bg-white" />
          ) : (
            <div className="text-center space-y-3 p-8">
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Inline preview is not supported for this file format ({preview.type || 'document'}).
              </p>
              <a
                href={preview.url}
                download={preview.name}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-500 text-slate-950 text-xs font-bold hover:bg-amber-400"
              >
                Download to View
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DocumentPreviewModal;
