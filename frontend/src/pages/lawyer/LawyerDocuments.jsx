import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Upload } from 'lucide-react';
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

const LawyerDocuments = () => {
  const dispatch = useDispatch();
  const fileInputRef = useRef(null);
  const { documents, uploading, loading, error, successMessage } = useSelector((state) => state.documents);
  const [selectedFile, setSelectedFile] = useState(null);
  const [category, setCategory] = useState('LAWYER_PLEADINGS');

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
    if (window.confirm('Are you sure you want to permanently delete this document from chamber vault?')) {
      dispatch(deleteDocumentRequest(id));
    }
  };

  return (
    <DashboardLayout title="Lawyer Chamber Document Vault">
      <div className="space-y-8">
        {(error || successMessage) && (
          <div className={`px-4 py-3 rounded-xl text-xs font-semibold border ${error ? 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 text-red-700 dark:text-red-300' : 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300'}`}>
            {error || successMessage}
          </div>
        )}

        <Card className="p-6 space-y-4">
          <h3 className="text-base font-bold text-navy-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
            Upload Pleadings / Legal Submissions / Case Templates
          </h3>

          <form onSubmit={handleUpload} className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
            <div className="sm:col-span-6">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Select File (PDF, DOCX, DOC up to 10MB):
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
                Classification:
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white dark:bg-slate-950 cursor-pointer"
              >
                <option value="LAWYER_PLEADINGS">Drafted Pleadings / Writ Petition</option>
                <option value="COURT_ORDER">Court Order / Interim Injunction</option>
                <option value="VAKALATNAMA">Vakalatnama / Memo of Appearance</option>
                <option value="GENERAL">General Chamber Template</option>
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
          title="Chamber Documents"
          emptyText="No files currently stored in chamber vault."
          documents={documents}
          loading={loading}
          onDelete={handleDelete}
        />
      </div>
    </DashboardLayout>
  );
};

export default LawyerDocuments;
