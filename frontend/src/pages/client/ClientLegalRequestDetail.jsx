import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ChevronLeft } from 'lucide-react';
import { fetchRequestDetailRequest } from '../../store/slices/legalRequestSlice';
import { uploadDocumentRequest } from '../../store/slices/documentSlice';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import StatusTimeline from '../../components/common/StatusTimeline';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import DocumentVaultPanel from '../../components/common/DocumentVaultPanel';
import RequestCounselSidebar from '../../components/client/RequestCounselSidebar';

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
    setTimeout(() => dispatch(fetchRequestDetailRequest(id)), 1000);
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
        <Link to="/app/legal-requests" className="inline-flex items-center gap-1 text-xs font-semibold text-navy-900 dark:text-amber-400 hover:text-gold-600">
          <ChevronLeft className="w-4 h-4" /> Back to My Requests
        </Link>

        <Card className="p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3 mb-2">
            <div>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Lifecycle Progression</span>
              <h3 className="text-base font-bold text-navy-900 dark:text-white">Tracking Ref: {currentRequest.request_number}</h3>
            </div>
            <Badge variant="navy" size="sm">Status: {currentRequest.status?.replace(/_/g, ' ')}</Badge>
          </div>
          <StatusTimeline currentStatus={currentRequest.status} />
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-6">
            <Card className="p-6 sm:p-8 space-y-4">
              <h2 className="text-lg font-bold text-navy-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
                {currentRequest.title}
              </h2>
              <div className="prose prose-slate dark:prose-invert max-w-none text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                {currentRequest.description}
              </div>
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

            <DocumentVaultPanel
              title="Matter Documents & Exhibits"
              label="Upload Additional Document / Notice / FIR:"
              buttonText="Upload"
              documents={currentRequest.documents || []}
              selectedFile={selectedFile}
              setSelectedFile={setSelectedFile}
              uploading={uploading}
              onUpload={handleFileUpload}
            />
          </div>

          <RequestCounselSidebar request={currentRequest} />
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ClientLegalRequestDetail;
