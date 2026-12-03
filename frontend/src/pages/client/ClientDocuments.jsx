import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FolderLock, Upload, Download, Trash2, FileText, ShieldCheck } from 'lucide-react';
import { uploadDocumentRequest, deleteDocumentRequest } from '../../store/slices/documentSlice';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const ClientDocuments = () => {
  const dispatch = useDispatch();
  const { documents, uploading, loading } = useSelector((state) => state.documents);
  const [selectedFile, setSelectedFile] = useState(null);
  const [category, setCategory] = useState('GENERAL');

  const handleUpload = (e) => {
    e.preventDefault();
    if (!selectedFile) return;

    const formData = new FormData();
    formData.append('file', selectedFile);
    formData.append('document_category', category);

    dispatch(uploadDocumentRequest(formData));
    setSelectedFile(null);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to permanently delete this document from your vault?')) {
      dispatch(deleteDocumentRequest(id));
    }
  };

  return (
    <DashboardLayout title="Confidential Document Vault">
      <div className="space-y-8">
        {/* Security Banner */}
        <div className="p-4 bg-navy-900 text-slate-200 rounded-2xl border border-navy-700 flex items-center justify-between shadow-md">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gold-500/20 text-gold-400 flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Client-Counsel Confidentiality Protected</h3>
              <p className="text-xs text-slate-400">
                All document uploads are secured with 256-bit encryption and restricted strictly to authorized lawyers on your cases.
              </p>
            </div>
          </div>
        </div>

        {/* Upload Card */}
        <Card className="p-6 space-y-4">
          <h3 className="text-base font-bold text-navy-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
            Upload Document to Vault
          </h3>

          <form onSubmit={handleUpload} className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
            <div className="sm:col-span-6">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Select File (PDF, JPG, PNG, DOC, DOCX up to 10MB):
              </label>
              <input
                type="file"
                onChange={(e) => setSelectedFile(e.target.files[0])}
                className="w-full text-xs text-slate-500 dark:text-slate-400 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-navy-900 dark:file:bg-amber-500 file:text-white dark:file:text-slate-950"
              />
            </div>

            <div className="sm:col-span-4">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Document Classification:
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white dark:bg-slate-950 cursor-pointer"
              >
                <option value="GENERAL">General Evidence / Document</option>
                <option value="FIR_COPY">Police FIR / GD Copy</option>
                <option value="LEGAL_NOTICE">Legal Notice / Demand</option>
                <option value="AGREEMENT">Contract / Property Deed</option>
                <option value="ID_PROOF">Government Identity Proof</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <Button
                type="submit"
                variant="primary"
                size="md"
                disabled={!selectedFile}
                isLoading={uploading}
                className="w-full text-xs"
              >
                <Upload className="w-3.5 h-3.5 mr-1" /> Upload
              </Button>
            </div>
          </form>
        </Card>

        {/* Uploaded List */}
        <Card className="p-6 space-y-4">
          <h3 className="text-base font-bold text-navy-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
            Uploaded Documents
          </h3>

          {documents.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-400">
              Your document vault is currently empty.
            </div>
          ) : (
            <div className="space-y-2">
              {documents.map((doc) => (
                <div
                  key={doc.id}
                  className="p-4 bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-gold-500 flex-shrink-0" />
                    <div>
                      <span className="font-bold text-navy-900 dark:text-white block">{doc.original_name}</span>
                      <span className="text-[10px] text-slate-400">
                        {doc.document_category} • {(doc.file_size / (1024 * 1024)).toFixed(2)} MB
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={`http://localhost:5000/api/v1/documents/${doc.id}/download`}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-navy-900 dark:text-white font-semibold inline-flex items-center gap-1"
                    >
                      <Download className="w-3.5 h-3.5" /> Download
                    </a>
                    <button
                      onClick={() => handleDelete(doc.id)}
                      className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default ClientDocuments;
