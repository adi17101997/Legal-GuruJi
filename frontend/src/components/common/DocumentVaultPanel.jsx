import React from 'react';
import { Upload, Download } from 'lucide-react';
import Card from '../common/Card';
import Button from '../common/Button';

const DocumentVaultPanel = ({
  title = 'Pleadings & Documents',
  label = 'Attach Document:',
  buttonText = 'Upload to Case',
  documents = [],
  selectedFile,
  setSelectedFile,
  uploading,
  onUpload,
}) => (
  <Card className="p-6 space-y-4">
    <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
      <h3 className="text-base font-bold text-navy-900 dark:text-white">{title}</h3>
      <span className="text-xs text-slate-400">{documents.length} Files Attached</span>
    </div>

    <form onSubmit={onUpload} className="space-y-2 p-3 bg-slate-50 dark:bg-slate-800/70 rounded-xl border border-slate-200 dark:border-slate-700">
      <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300">{label}</label>
      <input
        type="file"
        onChange={(e) => setSelectedFile(e.target.files[0])}
        className="text-xs text-slate-500 file:mr-2 file:py-1.5 file:px-3 file:rounded file:border-0 file:text-xs file:bg-navy-900 file:text-white w-full"
      />
      <Button type="submit" variant="primary" size="sm" disabled={!selectedFile} isLoading={uploading} className="w-full text-xs mt-1">
        <Upload className="w-3.5 h-3.5 mr-1" /> {buttonText}
      </Button>
    </form>

    <div className="space-y-2 pt-1">
      {documents.length === 0 ? (
        <p className="text-xs text-slate-400 text-center py-4">No documents attached yet.</p>
      ) : (
        documents.map((doc) => (
          <div key={doc.id} className="p-3 bg-white rounded-xl border border-slate-200 flex items-center justify-between text-xs">
            <div className="truncate max-w-[180px]">
              <span className="font-semibold text-navy-900 block truncate">{doc.original_name}</span>
              <span className="text-[10px] text-slate-400">
                {(doc.file_size / (1024 * 1024)).toFixed(2)} MB
                {doc.document_category ? ` • ${doc.document_category}` : ''}
              </span>
            </div>
            <a
              href={`http://localhost:5000/api/v1/documents/${doc.id}/download`}
              target="_blank"
              rel="noreferrer"
              className="p-1.5 border border-slate-200 rounded-lg text-gold-600 hover:bg-slate-50"
            >
              <Download className="w-4 h-4" />
            </a>
          </div>
        ))
      )}
    </div>
  </Card>
);

export default DocumentVaultPanel;
