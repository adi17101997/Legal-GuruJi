import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Calendar, FileText, ArrowLeft, Scale } from 'lucide-react';
import { fetchAdvocateDetailRequest } from '../../store/slices/advocateSlice';
import { createLegalRequest } from '../../store/slices/legalRequestSlice';
import { useToast } from '../../context/ToastContext';
import AdvocateDetailHeader from '../../components/advocates/AdvocateDetailHeader';
import AdvocateContactModal from '../../components/advocates/AdvocateContactModal';

const DAYS_OF_WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const AdvocateDetailPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const { currentAdvocate, loading } = useSelector((state) => state.advocates);
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  useEffect(() => {
    if (id) dispatch(fetchAdvocateDetailRequest(id));
  }, [dispatch, id]);

  const handleOpenContact = () => {
    if (!isAuthenticated) {
      showToast('Please login first to contact an advocate or raise a request.', 'error');
      navigate('/login?redirect=' + encodeURIComponent(window.location.pathname));
      return;
    }
    setContactModalOpen(true);
  };

  const handleSubmitRequest = (values) => {
    if (!isAuthenticated) {
      showToast('Please login first to raise a legal request.', 'error');
      navigate('/login?redirect=' + encodeURIComponent(window.location.pathname));
      return;
    }
    dispatch(
      createLegalRequest({
        ...values,
        advocate_id: currentAdvocate.id,
        legal_category_id: 1,
        state: currentAdvocate.state,
        city: currentAdvocate.city,
        contact_name: user?.full_name || '',
        contact_phone: user?.phone || '',
        contact_email: user?.email || '',
      })
    );
    showToast(`Legal request sent to ${currentAdvocate.user?.full_name || 'the advocate'}!`, 'success');
    setSubmitSuccess(true);
  };

  if (loading || !currentAdvocate) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 py-24 text-center">
        <div className="animate-pulse space-y-4 max-w-sm mx-auto">
          <div className="w-16 h-16 rounded-3xl bg-slate-200 dark:bg-slate-800 mx-auto" />
          <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">Loading advocate chamber profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 py-10 lg:py-16 transition-colors duration-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Link to="/advocates" className="inline-flex items-center text-xs font-bold text-slate-500 dark:text-slate-400 hover:text-amber-600 dark:hover:text-amber-400 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1.5" /> Back to Advocates Directory
        </Link>

        <AdvocateDetailHeader advocate={currentAdvocate} onContactClick={handleOpenContact} />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-8">
            <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl space-y-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 font-serif">
                <FileText className="w-5 h-5 text-amber-500" /> Professional Background &amp; Standing
              </h3>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line font-serif">
                {currentAdvocate.bio || 'Advocate practicing before High Courts and District Courts with extensive experience in legal drafting, representation, and advisory.'}
              </p>
              {currentAdvocate.office_address && (
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 font-medium">
                  <strong>Chamber / Office:</strong> {currentAdvocate.office_address}
                </div>
              )}
            </div>

            <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl space-y-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 font-serif">
                <Scale className="w-5 h-5 text-amber-500" /> Specialized Practice Areas
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(currentAdvocate.practice_areas || []).map((area, idx) => (
                  <div key={idx} className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-2.5">
                    <div className="w-2 h-2 rounded-full bg-amber-500 shrink-0" /><span>{area}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl space-y-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2 font-serif">
                <Calendar className="w-4 h-4 text-amber-500" /> Weekly Availability
              </h3>
              <div className="space-y-2">
                {currentAdvocate.availabilities?.length > 0 ? (
                  currentAdvocate.availabilities.map((slot) => (
                    <div key={slot.id} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs">
                      <span className="text-slate-700 dark:text-slate-300 font-medium">
                        {typeof slot.day_of_week === 'string' ? slot.day_of_week : DAYS_OF_WEEK[slot.day_of_week] || `Day ${slot.day_of_week}`}
                      </span>
                      <span className="font-mono font-bold text-amber-600 dark:text-amber-400">{slot.start_time} - {slot.end_time}</span>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-slate-500 dark:text-slate-400">Monday - Friday (10:00 - 18:00)</p>
                )}
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-amber-500/10 border border-amber-500/20 text-xs text-slate-700 dark:text-slate-300 space-y-2">
              <h4 className="font-bold text-amber-600 dark:text-amber-400 font-mono uppercase tracking-wider text-[11px]">Fee Agreement Policy</h4>
              <p className="leading-relaxed">Initial consultation is scheduled at the advocate&apos;s configured fee. Subsequent litigation, drafting, or court appearance fees are mutually agreed upon directly between the client and the advocate.</p>
            </div>
          </div>
        </div>

        <AdvocateContactModal
          isOpen={contactModalOpen}
          onClose={() => { setContactModalOpen(false); setSubmitSuccess(false); }}
          advocate={currentAdvocate}
          submitSuccess={submitSuccess}
          onSubmitRequest={handleSubmitRequest}
        />
      </div>
    </div>
  );
};

export default AdvocateDetailPage;
