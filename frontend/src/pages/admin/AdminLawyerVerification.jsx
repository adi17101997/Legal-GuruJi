import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ShieldCheck } from 'lucide-react';
import {
  fetchVerificationsRequest,
  reviewVerificationRequest,
} from '../../store/slices/adminSlice';
import DashboardLayout from '../../components/layout/DashboardLayout';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';
import Pagination from '../../components/common/Pagination';
import VerificationCard from '../../components/admin/VerificationCard';

const SIZE = 10;

const AdminLawyerVerification = () => {
  const dispatch = useDispatch();
  const { verifications, totalVerifications, verificationsMeta, loading } = useSelector((state) => state.admin);
  const [statusFilter, setStatusFilter] = useState('PENDING');
  const [reviewRemarks, setReviewRemarks] = useState({});
  const [page, setPage] = useState(0);

  useEffect(() => {
    dispatch(fetchVerificationsRequest({ status: statusFilter, page, size: SIZE }));
  }, [dispatch, statusFilter, page]);

  const handleReview = (id, status) => {
    const remarks =
      reviewRemarks[id] ||
      (status === 'VERIFIED' ? 'Credentials verified with State Bar Council' : 'Rejected');
    dispatch(reviewVerificationRequest({ id, status, review_remarks: remarks }));
  };

  return (
    <DashboardLayout title="Advocate Bar Council Verification Desk">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-750 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white dark:bg-slate-900 max-w-xs shadow-xs cursor-pointer"
          >
            <option value="PENDING">Pending Review Queue</option>
            <option value="VERIFIED">Verified Advocates</option>
            <option value="REJECTED">Rejected Submissions</option>
            <option value="">All Applications</option>
          </select>
        </div>

        {loading ? (
          <LoadingSpinner text="Fetching verification applications..." />
        ) : verifications.length === 0 ? (
          <EmptyState
            icon={ShieldCheck}
            title="No applications in queue"
            description="All advocate Bar Council verification submissions have been reviewed."
          />
        ) : (
          <div className="space-y-4">
            {verifications.map((v) => (
              <VerificationCard
                key={v.id}
                v={v}
                remark={reviewRemarks[v.id] || ''}
                onRemarkChange={(val) => setReviewRemarks((prev) => ({ ...prev, [v.id]: val }))}
                onReview={handleReview}
              />
            ))}
          </div>
        )}

        <Pagination
          meta={verificationsMeta}
          page={page}
          size={SIZE}
          total={totalVerifications}
          onPageChange={setPage}
        />
      </div>
    </DashboardLayout>
  );
};

export default AdminLawyerVerification;
