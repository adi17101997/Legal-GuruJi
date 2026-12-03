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
  Lock,
  Plus,
  CheckCircle2
} from 'lucide-react';
import { fetchCaseDetailRequest, updateCaseStatusRequest, addCaseNoteRequest } from '../../store/slices/caseSlice';
import { uploadDocumentRequest } from '../../store/slices/documentSlice';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import FormField from '../../components/common/FormField';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const LawyerCaseDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { currentCase, loading } = useSelector((state) => state.cases);
  const { uploading } = useSelector((state) => state.documents);

  const [status, setStatus] = useState('');
  const [nextHearingDate, setNextHearingDate] = useState('');
  const [courtName, setCourtName] = useState('');
  const [newNote, setNewNote] = useState('');
  const [isInternalNote, setIsInternalNote] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  useEffect(() => {
    dispatch(fetchCaseDetailRequest(id));
  }, [dispatch, id]);

  useEffect(() => {
    if (currentCase) {
      setStatus(currentCase.status);
      setNextHearingDate(currentCase.next_hearing_date || '');
      setCourtName(currentCase.court_name || '');
    }
  }, [currentCase]);

  const handleUpdateStatus = (e) => {
    e.preventDefault();
    dispatch(
      updateCaseStatusRequest({
        id,
        status,
        next_hearing_date: nextHearingDate,
        court_name: courtName,
      })
    );
  };

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!newNote.trim()) return;

    dispatch(
      addCaseNoteRequest({
        id,
        note_content: newNote,
        is_internal: isInternalNote,
      })
    );
    setNewNote('');
  };

  const handleUpload = (e) => {
    e.preventDefault();
    if (!selectedFile) return;

    const formData = new FormData();
    formData.append('file', selectedFile);
    formData.append('case_id', id);
    formData.append('document_category', 'LAWYER_PLEADINGS');

    dispatch(uploadDocumentRequest(formData));
    setSelectedFile(null);
    setTimeout(() => {
      dispatch(fetchCaseDetailRequest(id));
    }, 1000);
  };

  if (loading || !currentCase) {
    return (
      <DashboardLayout title="Case Docket">
        <LoadingSpinner text="Loading case docket..." />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title={`Case Docket: ${currentCase.case_number}`}>
      <div className="space-y-6">
        <Link
          to="/advocate/cases"
          className="inline-flex items-center gap-1 text-xs font-semibold text-navy-900 dark:text-amber-400 hover:text-gold-600"
        >
          <ChevronLeft className="w-4 h-4" /> Back to Active Cases
        </Link>

        {/* Header Summary */}
        <Card className="p-6 sm:p-8 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-mono text-xs font-bold text-navy-900 dark:text-amber-300 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                  {currentCase.case_number}
                </span>
                <Badge variant={currentCase.status === 'ACTIVE' ? 'success' : 'default'} size="xs">
                  {currentCase.status}
                </Badge>
                <Badge variant="danger" size="xs">
                  {currentCase.priority} Priority
                </Badge>
              </div>
              <h1 className="text-xl font-bold text-navy-900 dark:text-white">{currentCase.title}</h1>
            </div>

            <div className="text-right sm:text-left text-xs">
              <span className="text-slate-400 block">Client Name</span>
              <p className="font-bold text-navy-900 dark:text-white">{currentCase.client?.user?.full_name}</p>
              <p className="text-slate-500 dark:text-slate-400">{currentCase.client?.user?.phone}</p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {currentCase.description}
          </p>
        </Card>

        {/* 2-Column: Docket Management & Diary Notes */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Hearing Diary & Notes (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Add Note Card */}
            <Card className="p-6 space-y-4">
              <h3 className="text-base font-bold text-navy-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
                Record Proceeding Note / Entry
              </h3>

              <form onSubmit={handleAddNote} className="space-y-3">
                <textarea
                  rows={3}
                  placeholder="Record order summary, evidence tendered, or strategy note..."
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white dark:bg-slate-950"
                  required
                />

                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isInternalNote}
                      onChange={(e) => setIsInternalNote(e.target.checked)}
                      className="rounded text-amber-500 focus:ring-amber-500"
                    />
                    <span className="flex items-center gap-1 text-slate-600 dark:text-slate-300">
                      <Lock className="w-3.5 h-3.5 text-amber-600" /> Internal Chamber Note (Hidden from Client)
                    </span>
                  </label>

                  <Button type="submit" variant="primary" size="sm" className="text-xs">
                    <Plus className="w-3.5 h-3.5 mr-1" /> Add Entry
                  </Button>
                </div>
              </form>
            </Card>

            {/* Existing Notes */}
            <Card className="p-6 space-y-4">
              <h3 className="text-base font-bold text-navy-900 border-b border-slate-100 pb-2">
                Proceedings History
              </h3>

              {(currentCase.notes || []).length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-4">No notes recorded yet.</p>
              ) : (
                <div className="space-y-3">
                  {currentCase.notes.map((note) => (
                    <div
                      key={note.id}
                      className={`p-4 rounded-xl border text-xs space-y-1.5 ${
                        note.is_internal
                          ? 'bg-amber-50/70 border-amber-200'
                          : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      <div className="flex items-center justify-between text-slate-500">
                        <span className="font-bold text-navy-900 flex items-center gap-1.5">
                          {note.author?.full_name}
                          {note.is_internal && (
                            <Badge variant="warning" size="xs">
                              Internal Chamber Note
                            </Badge>
                          )}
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

          {/* Right: Hearing Dates, Court & Docs (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Update Hearing & Court */}
            <Card className="p-6 space-y-4">
              <h3 className="text-base font-bold text-navy-900 border-b border-slate-100 pb-2">
                Hearing & Docket Settings
              </h3>

              <form onSubmit={handleUpdateStatus} className="space-y-3 text-xs">
                <FormField
                  label="Status"
                  name="status"
                  as="select"
                  options={[
                    { label: 'Active', value: 'ACTIVE' },
                    { label: 'On Hold', value: 'ON_HOLD' },
                    { label: 'Resolved', value: 'RESOLVED' },
                    { label: 'Closed', value: 'CLOSED' },
                  ]}
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                />

                <FormField
                  label="Next Court Hearing Date"
                  name="nextHearingDate"
                  type="date"
                  value={nextHearingDate}
                  onChange={(e) => setNextHearingDate(e.target.value)}
                />

                <FormField
                  label="Court / Bench"
                  name="courtName"
                  value={courtName}
                  onChange={(e) => setCourtName(e.target.value)}
                />

                <Button type="submit" variant="gold" size="sm" className="w-full font-bold shadow-gold">
                  Update Case Docket
                </Button>
              </form>
            </Card>

            {/* Pleadings & Documents */}
            <Card className="p-6 space-y-4">
              <h3 className="text-base font-bold text-navy-900 border-b border-slate-100 pb-2">
                Pleadings & Exhibits
              </h3>

              <form onSubmit={handleUpload} className="space-y-2 p-3 bg-slate-50 rounded-xl border border-slate-200">
                <label className="block text-[11px] font-semibold text-slate-700">Upload Pleading / Petition:</label>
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
                  <Upload className="w-3.5 h-3.5 mr-1" /> Attach to Case File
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
                      <div className="truncate max-w-[160px]">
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

export default LawyerCaseDetail;
