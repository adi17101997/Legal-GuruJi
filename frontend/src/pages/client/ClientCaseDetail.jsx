import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Briefcase,
  Calendar,
  Clock,
  Download,
  Upload,
  ChevronLeft,
  ShieldCheck,
  FileText,
  User
} from 'lucide-react';
import { fetchCaseDetailRequest } from '../../store/slices/caseSlice';
import { uploadDocumentRequest } from '../../store/slices/documentSlice';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const ClientCaseDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { currentCase, loading } = useSelector((state) => state.cases);
  const { uploading } = useSelector((state) => state.documents);

  const [selectedFile, setSelectedFile] = useState(null);

  useEffect(() => {
    dispatch(fetchCaseDetailRequest(id));
  }, [dispatch, id]);

  const handleUpload = (e) => {
    e.preventDefault();
    if (!selectedFile) return;

    const formData = new FormData();
    formData.append('file', selectedFile);
    formData.append('case_id', id);
    formData.append('document_category', 'CASE_EVIDENCE');

    dispatch(uploadDocumentRequest(formData));
    setSelectedFile(null);
    setTimeout(() => {
      dispatch(fetchCaseDetailRequest(id));
    }, 1000);
  };

  if (loading || !currentCase) {
    return (
      <DashboardLayout title="Case File">
        <LoadingSpinner text="Opening court case docket..." />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title={`Case ${currentCase.case_number}`}>
      <div className="space-y-6">
        {/* Back Link */}
        <Link
          to="/app/cases"
          className="inline-flex items-center gap-1 text-xs font-semibold text-navy-900 hover:text-gold-600"
        >
          <ChevronLeft className="w-4 h-4" /> Back to My Cases
        </Link>

        {/* Top Header Card */}
        <Card className="p-6 sm:p-8 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-mono text-xs font-bold text-navy-900 bg-slate-100 px-2 py-0.5 rounded">
                  {currentCase.case_number}
                </span>
                <Badge variant={currentCase.status === 'ACTIVE' ? 'success' : 'default'} size="xs">
                  {currentCase.status}
                </Badge>
                <Badge variant="danger" size="xs">
                  Priority: {currentCase.priority}
                </Badge>
              </div>
              <h1 className="text-xl sm:text-2xl font-bold text-navy-900">{currentCase.title}</h1>
            </div>

            {currentCase.next_hearing_date && (
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs space-y-0.5 text-right sm:text-left">
                <span className="text-[10px] text-amber-800 uppercase font-bold">Upcoming Court Hearing</span>
                <p className="text-sm font-extrabold text-amber-950">{currentCase.next_hearing_date}</p>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-600">
            <div>
              <span className="text-slate-400 block">Court Jurisdiction:</span>
              <span className="font-bold text-navy-900">{currentCase.court_name || 'Tribunal Pending'}</span>
            </div>
            <div>
              <span className="text-slate-400 block">Filing / Suit No:</span>
              <span className="font-mono font-bold text-navy-900">{currentCase.case_filing_number || 'N/A'}</span>
            </div>
            <div>
              <span className="text-slate-400 block">Legal Discipline:</span>
              <span className="font-bold text-navy-900">{currentCase.category?.name}</span>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed pt-2">
            {currentCase.description}
          </p>
        </Card>

        {/* 2-Column: Notes & Documents */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Notes / Hearing Diary (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <Card className="p-6 space-y-4">
              <h3 className="text-base font-bold text-navy-900 border-b border-slate-100 pb-2 flex items-center gap-2">
                <Clock className="w-4 h-4 text-gold-500" /> Proceedings Diary & Case Notes
              </h3>

              {(currentCase.notes || []).length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-6">
                  No diary notes recorded yet by your advocate.
                </p>
              ) : (
                <div className="space-y-3">
                  {currentCase.notes.map((note) => (
                    <div key={note.id} className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5 text-xs">
                      <div className="flex items-center justify-between text-slate-400">
                        <span className="font-semibold text-navy-900">
                          {note.author?.full_name} ({note.author?.role})
                        </span>
                        <span>{new Date(note.created_at).toLocaleDateString('en-IN', { dateStyle: 'medium' })}</span>
                      </div>
                      <p className="text-slate-700 leading-relaxed whitespace-pre-line">{note.note_content}</p>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>

          {/* Documents Vault (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <Card className="p-6 space-y-4">
              <h3 className="text-base font-bold text-navy-900 border-b border-slate-100 pb-2">
                Pleadings & Documents
              </h3>

              <form onSubmit={handleUpload} className="space-y-2 p-3 bg-slate-50 rounded-xl border border-slate-200">
                <label className="block text-[11px] font-semibold text-slate-700">Attach Document:</label>
                <input
                  type="file"
                  onChange={(e) => setSelectedFile(e.target.files[0])}
                  className="text-xs text-slate-500 file:mr-2 file:py-1.5 file:px-3 file:rounded file:border-0 file:text-xs file:bg-navy-900 file:text-white w-full"
                />
                <Button
                  type="submit"
                  variant="primary"
                  size="sm"
                  disabled={!selectedFile}
                  isLoading={uploading}
                  className="w-full text-xs mt-1"
                >
                  <Upload className="w-3.5 h-3.5 mr-1" /> Upload to Case
                </Button>
              </form>

              <div className="space-y-2 pt-1">
                {(currentCase.documents || []).length === 0 ? (
                  <p className="text-xs text-slate-400 text-center py-4">No documents in docket.</p>
                ) : (
                  currentCase.documents.map((doc) => (
                    <div
                      key={doc.id}
                      className="p-3 bg-white rounded-xl border border-slate-200 flex items-center justify-between text-xs"
                    >
                      <div className="truncate max-w-[180px]">
                        <span className="font-semibold text-navy-900 block truncate">{doc.original_name}</span>
                        <span className="text-[10px] text-slate-400">{(doc.file_size / (1024 * 1024)).toFixed(2)} MB</span>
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
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ClientCaseDetail;
