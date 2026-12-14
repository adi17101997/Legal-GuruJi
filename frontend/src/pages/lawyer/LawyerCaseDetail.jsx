import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ChevronLeft } from 'lucide-react';
import { fetchCaseDetailRequest, updateCaseStatusRequest, addCaseNoteRequest } from '../../store/slices/caseSlice';
import { uploadDocumentRequest } from '../../store/slices/documentSlice';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { LawyerCaseNotesPanel, LawyerCaseSidebar } from '../../components/lawyer/LawyerCasePanels';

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
    dispatch(updateCaseStatusRequest({ id, status, next_hearing_date: nextHearingDate, court_name: courtName }));
  };

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!newNote.trim()) return;
    dispatch(addCaseNoteRequest({ id, note_content: newNote, is_internal: isInternalNote }));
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
    setTimeout(() => dispatch(fetchCaseDetailRequest(id)), 1000);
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
        <Link to="/advocate/cases" className="inline-flex items-center gap-1 text-xs font-semibold text-navy-900 dark:text-amber-400 hover:text-gold-600">
          <ChevronLeft className="w-4 h-4" /> Back to Active Cases
        </Link>

        <Card className="p-6 sm:p-8 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-mono text-xs font-bold text-navy-900 dark:text-amber-300 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                  {currentCase.case_number}
                </span>
                <Badge variant={currentCase.status === 'ACTIVE' ? 'success' : 'default'} size="xs">{currentCase.status}</Badge>
                <Badge variant="danger" size="xs">{currentCase.priority} Priority</Badge>
              </div>
              <h1 className="text-xl font-bold text-navy-900 dark:text-white">{currentCase.title}</h1>
            </div>
            <div className="text-right sm:text-left text-xs">
              <span className="text-slate-400 block">Client Name</span>
              <p className="font-bold text-navy-900 dark:text-white">{currentCase.client?.user?.full_name}</p>
              <p className="text-slate-500 dark:text-slate-400">{currentCase.client?.user?.phone}</p>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{currentCase.description}</p>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <LawyerCaseNotesPanel
            notes={currentCase.notes || []}
            newNote={newNote}
            setNewNote={setNewNote}
            isInternalNote={isInternalNote}
            setIsInternalNote={setIsInternalNote}
            onAddNote={handleAddNote}
          />
          <LawyerCaseSidebar
            status={status}
            setStatus={setStatus}
            nextHearingDate={nextHearingDate}
            setNextHearingDate={setNextHearingDate}
            courtName={courtName}
            setCourtName={setCourtName}
            onUpdateStatus={handleUpdateStatus}
            documents={currentCase.documents || []}
            selectedFile={selectedFile}
            setSelectedFile={setSelectedFile}
            uploading={uploading}
            onUpload={handleUpload}
          />
        </div>
      </div>
    </DashboardLayout>
  );
};

export default LawyerCaseDetail;
