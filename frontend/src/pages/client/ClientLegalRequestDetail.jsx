import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  FileText,
  Clock,
  MapPin,
  ShieldCheck,
  Upload,
  Download,
  Calendar,
  ChevronLeft,
  UserCheck,
  AlertCircle
} from 'lucide-react';
import { fetchRequestDetailRequest } from '../../store/slices/legalRequestSlice';
import { uploadDocumentRequest } from '../../store/slices/documentSlice';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import StatusTimeline from '../../components/common/StatusTimeline';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const ClientLegalRequestDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { currentRequest, loading } = useSelector((state) => state.legalRequest);
  const { uploading } = useSelector((state) => state.documents);

  const [selectedFile, setSelectedFile] = useState(null);

  useEffect(() => {
    dispatch(fetchRequestDetailRequest(id));
  }, [dispatch, id]);

  const handleFileUpload = (e) => {
    e.preventDefault();
    if (!selectedFile) return;

    const formData = new FormData();
    formData.append('file', selectedFile);
    formData.append('legal_request_id', id);
    formData.append('document_category', 'CLIENT_SUBMISSION');

    dispatch(uploadDocumentRequest(formData));
    setSelectedFile(null);
    setTimeout(() => {
      dispatch(fetchRequestDetailRequest(id));
    }, 1000);
  };

  if (loading || !currentRequest) {
    return (
      <DashboardLayout title="Request Details">
        <LoadingSpinner text="Loading legal request matter file..." />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title={`Legal Request ${currentRequest.request_number}`}>
      <div className="space-y-6">
        {/* Top Back Nav */}
        <Link
          to="/app/legal-requests"
          className="inline-flex items-center gap-1 text-xs font-semibold text-navy-900 dark:text-amber-400 hover:text-gold-600"
        >
          <ChevronLeft className="w-4 h-4" /> Back to My Requests
        </Link>

        {/* Visual Timeline Card */}
        <Card className="p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3 mb-2">
            <div>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                Lifecycle Progression
              </span>
              <h3 className="text-base font-bold text-navy-900 dark:text-white">
                Tracking Ref: {currentRequest.request_number}
              </h3>
            </div>
            <Badge variant="navy" size="sm">
              Status: {currentRequest.status?.replace(/_/g, ' ')}
            </Badge>
          </div>

          <StatusTimeline currentStatus={currentRequest.status} />
        </Card>

        {/* 2-Column Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Details (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            <Card className="p-6 sm:p-8 space-y-4">
              <h2 className="text-lg font-bold text-navy-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
                {currentRequest.title}
              </h2>

              <div className="prose prose-slate dark:prose-invert max-w-none text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                {currentRequest.description}
              </div>

              {/* Checklist Badges */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-2">
                {currentRequest.has_fir && <Badge variant="warning">FIR / GD Registered</Badge>}
                {currentRequest.has_court_case && <Badge variant="info">Ongoing Litigation</Badge>}
                {currentRequest.has_legal_notice && <Badge variant="navy">Legal Notice Involved</Badge>}
                {currentRequest.is_urgent && <Badge variant="danger">High Priority / Urgent</Badge>}
              </div>

              {currentRequest.review_notes && (
                <div className="p-4 bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl text-xs space-y-1 mt-4">
                  <span className="font-bold text-navy-900 dark:text-white block">Legal Desk Notes:</span>
                  <p className="text-slate-600 dark:text-slate-300">{currentRequest.review_notes}</p>
                </div>
              )}
            </Card>

            {/* Document Vault */}
            <Card className="p-6 sm:p-8 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                <h3 className="text-base font-bold text-navy-900 dark:text-white">Matter Documents & Exhibits</h3>
                <span className="text-xs text-slate-400">
                  {currentRequest.documents?.length || 0} Files Attached
                </span>
              </div>

              {/* Upload Form */}
              <form onSubmit={handleFileUpload} className="p-4 bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl space-y-3">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Upload Additional Document / Notice / FIR:
                </label>
                <div className="flex flex-col sm:flex-row items-center gap-3">
                  <input
                    type="file"
                    onChange={(e) => setSelectedFile(e.target.files[0])}
                    className="text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-navy-900 file:text-white hover:file:bg-navy-950 w-full"
                  />
                  <Button
                    type="submit"
                    variant="primary"
                    size="sm"
                    disabled={!selectedFile}
                    isLoading={uploading}
                    className="w-full sm:w-auto text-xs flex-shrink-0"
                  >
                    <Upload className="w-3.5 h-3.5 mr-1" /> Upload
                  </Button>
                </div>
              </form>

              {/* Attached List */}
              <div className="space-y-2 pt-2">
                {(currentRequest.documents || []).length === 0 ? (
                  <p className="text-xs text-slate-400 text-center py-4">
                    No documents attached yet.
                  </p>
                ) : (
                  currentRequest.documents.map((doc) => (
                    <div
                      key={doc.id}
                      className="p-3 bg-white rounded-xl border border-slate-200 flex items-center justify-between text-xs"
                    >
                      <div>
                        <span className="font-semibold text-navy-900 block">{doc.original_name}</span>
                        <span className="text-[10px] text-slate-400">
                          {(doc.file_size / (1024 * 1024)).toFixed(2)} MB • {doc.document_category}
                        </span>
                      </div>
                      <a
                        href={`http://localhost:5000/api/v1/documents/${doc.id}/download`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-navy-900 font-bold transition-colors"
                      >
                        <Download className="w-3.5 h-3.5 text-gold-500" /> Download
                      </a>
                    </div>
                  ))
                )}
              </div>
            </Card>
          </div>

          {/* Right Meta (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            {/* Assigned Advocate */}
            <Card className="p-6 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Assigned Legal Counsel
              </h3>

              {currentRequest.assignedLawyer ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={currentRequest.assignedLawyer.user?.avatar_url || 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200'}
                      alt={currentRequest.assignedLawyer.user?.full_name}
                      className="w-12 h-12 rounded-xl object-cover border border-slate-200"
                    />
                    <div>
                      <h4 className="text-sm font-bold text-navy-900 dark:text-white">
                        {currentRequest.assignedLawyer.user?.full_name}
                      </h4>
                      <Badge variant="success" size="xs">
                        Verified Advocate
                      </Badge>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-xs space-y-1.5">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Enrollment:</span>
                      <span className="font-mono text-slate-800 dark:text-slate-200 font-semibold">
                        {currentRequest.assignedLawyer.bar_council_enrollment_number}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Council:</span>
                      <span className="text-slate-800 dark:text-slate-200">{currentRequest.assignedLawyer.state_bar_council}</span>
                    </div>
                  </div>

                  <Link to={`/lawyers/${currentRequest.assignedLawyer.id}`}>
                    <Button variant="secondary" size="sm" className="w-full mt-2 text-xs">
                      View Full Profile
                    </Button>
                  </Link>
                </div>
              ) : (
                <div className="p-4 bg-slate-50 dark:bg-slate-800/70 rounded-xl text-center space-y-2 border border-slate-200 dark:border-slate-700">
                  <Clock className="w-6 h-6 text-gold-500 mx-auto" />
                  <p className="text-xs text-slate-600 dark:text-slate-300 font-medium">
                    Our legal intake desk is reviewing your matter and assigning a specialized advocate.
                  </p>
                </div>
              )}
            </Card>

            {/* Jurisdiction Details */}
            <Card className="p-6 space-y-3 text-xs">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100 dark:border-slate-800 pb-2">
                Jurisdiction & Subject
              </h3>
              <div className="flex justify-between">
                <span className="text-slate-400">Category:</span>
                <span className="font-bold text-navy-900 dark:text-white">{currentRequest.category?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">State:</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">{currentRequest.state}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">City / District:</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">{currentRequest.city}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Submitted On:</span>
                <span className="text-slate-700 dark:text-slate-300">
                  {(currentRequest.created_at || currentRequest.createdAt)
                    ? new Date(currentRequest.created_at || currentRequest.createdAt).toLocaleDateString('en-IN', { dateStyle: 'medium' })
                    : '-'}
                </span>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ClientLegalRequestDetail;
