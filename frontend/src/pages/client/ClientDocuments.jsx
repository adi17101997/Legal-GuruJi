import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Upload, ShieldCheck } from 'lucide-react';
import {
  fetchDocumentsRequest,
  uploadDocumentRequest,
  deleteDocumentRequest,
  clearDocumentMessages,
} from '../../store/slices/documentSlice';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import DocumentListSection from '../../components/documents/DocumentListSection';

const ClientDocuments = () => {
  const dispatch = useDispatch();
  const fileInputRef = useRef(null);
  const { documents, uploading, loading, error, successMessage } = useSelector((state) => state.documents);
  const [selectedFile, setSelectedFile] = useState(null);
  const [category, setCategory] = useState('GENERAL');

  useEffect(() => {
    dispatch(fetchDocumentsRequest());
    return () => {
      dispatch(clearDocumentMessages());
    };
  }, [dispatch]);

  const handleUpload = (e) => {
    e.preventDefault();
    if (!selectedFile) return;

    const formData = new FormData();
    formData.append('file', selectedFile);
    formData.append('document_category', category);

    dispatch(uploadDocumentRequest(formData));
    setSelectedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to permanently delete this document from your vault?')) {
      dispatch(deleteDocumentRequest(id));
    }
  };

  return (
    <DashboardLayout title="Confidential Document Vault">
      <div className="space-y-8">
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

        {(error || successMessage) && (
          <div className={`px-4 py-3 rounded-xl text-xs font-semibold border ${error ? 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 text-red-700 dark:text-red-300' : 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300'}`}>
            {error || successMessage}
          </div>
        )}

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
                ref={fileInputRef}
                type="file"
                accept=".pdf,.jpg,.jpeg,.jfif,.png,.webp,.doc,.docx"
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

        <DocumentListSection
          title="Uploaded Documents"
          emptyText="No documents uploaded yet. Files uploaded here remain confidential."
          documents={documents}
          loading={loading}
          onDelete={handleDelete}
        />
      </div>
    </DashboardLayout>
  );
};

export default ClientDocuments;
