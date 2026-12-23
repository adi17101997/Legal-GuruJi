import React, { useEffect, useState } from 'react';
import { Eye, Download, Trash2, FileText } from 'lucide-react';
import Card from '../common/Card';
import axiosInstance from '../../services/axiosInstance';
import DocumentPreviewModal from './DocumentPreviewModal';

const DocumentListSection = ({ title, emptyText, documents, loading, onDelete }) => {
  const [preview, setPreview] = useState(null);
  const [busyId, setBusyId] = useState(null);

  useEffect(() => {
    return () => {
      if (preview?.url) URL.revokeObjectURL(preview.url);
    };
  }, [preview]);

  const fetchBlob = async (doc, endpoint) => {
    setBusyId(doc.id);
    try {
      const blob = await axiosInstance.get(`/documents/${doc.id}/${endpoint}`, {
        responseType: 'blob',
      });
      return URL.createObjectURL(blob);
    } finally {
      setBusyId(null);
    }
  };

  const handleView = async (doc) => {
    try {
      const url = await fetchBlob(doc, 'view');
      if (preview?.url) URL.revokeObjectURL(preview.url);
      setPreview({ url, name: doc.original_name, type: doc.file_type });
    } catch (err) {
      window.alert(err?.message || 'Unable to open document preview');
    }
  };

  const handleDownload = async (doc) => {
    try {
      const url = await fetchBlob(doc, 'download');
      const link = document.createElement('a');
      link.href = url;
      link.download = doc.original_name || 'document';
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (err) {
      window.alert(err?.message || 'Unable to download document');
    }
  };

  const closePreview = () => {
    if (preview?.url) URL.revokeObjectURL(preview.url);
    setPreview(null);
  };

  return (
    <>
      <Card className="p-6 space-y-4">
        <h3 className="text-base font-bold text-navy-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
          {title}
        </h3>

        {loading && documents.length === 0 ? (
          <div className="p-8 text-center text-xs text-slate-400">Loading documents...</div>
        ) : documents.length === 0 ? (
          <div className="p-8 text-center text-xs text-slate-400">{emptyText}</div>
        ) : (
          <div className="space-y-2">
            {documents.map((doc) => (
              <div
                key={doc.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 text-xs"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-navy-900/10 dark:bg-amber-500/10 text-navy-900 dark:text-amber-400 flex items-center justify-center flex-shrink-0">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-navy-900 dark:text-white truncate">{doc.original_name}</p>
                    <p className="text-[11px] text-slate-400">
                      {doc.document_category} • {Math.round((doc.file_size || 0) / 1024)} KB • {new Date(doc.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <button
                    type="button"
                    disabled={busyId === doc.id}
                    onClick={() => handleView(doc)}
                    className="px-3 py-1.5 rounded-lg border border-amber-500/40 bg-amber-500/10 hover:bg-amber-500/20 text-amber-700 dark:text-amber-300 font-semibold inline-flex items-center gap-1 cursor-pointer disabled:opacity-50"
                  >
                    <Eye className="w-3.5 h-3.5" /> View
                  </button>
                  <button
                    type="button"
                    disabled={busyId === doc.id}
                    onClick={() => handleDownload(doc)}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-navy-900 dark:text-white font-semibold inline-flex items-center gap-1 cursor-pointer disabled:opacity-50"
                  >
                    <Download className="w-3.5 h-3.5" /> Download
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(doc.id)}
                    className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 cursor-pointer"
                    title="Delete Document"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      <DocumentPreviewModal preview={preview} onClose={closePreview} />
    </>
  );
};

export default DocumentListSection;
