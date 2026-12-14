import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { MapPin, Scale, ShieldCheck } from 'lucide-react';
import { fetchLawyerDetailRequest } from '../../store/slices/lawyerSlice';
import { bookAppointmentRequest, clearAppointmentMessages } from '../../store/slices/appointmentSlice';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import LawyerBookingCard from '../../components/lawyers/LawyerBookingCard';

const LawyerDetailPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { selectedLawyer, loading } = useSelector((state) => state.lawyer);
  const { isAuthenticated } = useSelector((state) => state.auth);
  const { loading: bookingLoading, successMessage, error: bookingError } = useSelector((state) => state.appointments);

  const [selectedDate, setSelectedDate] = useState(new Date(Date.now() + 86400000).toISOString().split('T')[0]);
  const [selectedSlot, setSelectedSlot] = useState('11:00');
  const [consultationType, setConsultationType] = useState('ONLINE_VIDEO');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    dispatch(fetchLawyerDetailRequest(id));
    return () => { dispatch(clearAppointmentMessages()); };
  }, [dispatch, id]);

  const handleBook = (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      alert('Please log in as a client to schedule a consultation with this advocate.');
      navigate(`/login?redirect=/lawyers/${id}`);
      return;
    }
    const [hour, min] = selectedSlot.split(':').map(Number);
    const endMinutes = min + 30;
    const endFormatted = `${String(hour + Math.floor(endMinutes / 60)).padStart(2, '0')}:${String(endMinutes % 60).padStart(2, '0')}`;
    dispatch(bookAppointmentRequest({
      lawyer_id: Number(id),
      appointment_date: selectedDate,
      start_time: selectedSlot,
      end_time: endFormatted,
      consultation_type: consultationType,
      notes,
    }));
  };

  if (loading || !selectedLawyer) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
        <Navbar />
        <div className="flex-1 flex items-center justify-center"><LoadingSpinner text="Loading advocate profile..." /></div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navbar />
      <section className="bg-navy-950 text-white py-12 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center md:items-start gap-6">
          <img
            src={selectedLawyer.user?.avatar_url || 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=300'}
            alt={selectedLawyer.user?.full_name}
            className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl object-cover border-4 border-gold-500/40 shadow-xl"
          />
          <div className="space-y-2 text-center md:text-left flex-1">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
              <Badge variant="success" size="sm"><ShieldCheck className="w-3.5 h-3.5 mr-1" /> {selectedLawyer.state_bar_council}</Badge>
              <Badge variant="gold" size="sm">{selectedLawyer.experience_years} Years Experience</Badge>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">{selectedLawyer.user?.full_name}</h1>
            <p className="text-xs sm:text-sm text-slate-300 flex items-center justify-center md:justify-start gap-1">
              <MapPin className="w-4 h-4 text-gold-400" /> {selectedLawyer.office_address || `${selectedLawyer.city}, ${selectedLawyer.state}`}
            </p>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-8">
            <Card className="p-6 sm:p-8 space-y-4">
              <h2 className="text-lg font-bold text-navy-900 border-b border-slate-100 pb-2">Professional Overview & Background</h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {selectedLawyer.bio || 'Advocate practicing before High Courts and District Tribunals in India.'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100 text-xs">
                <div><span className="text-slate-400 block font-medium">Bar Council Enrollment:</span><span className="font-mono font-bold text-navy-900 text-sm">{selectedLawyer.bar_council_enrollment_number}</span></div>
                <div><span className="text-slate-400 block font-medium">Primary State Council:</span><span className="font-bold text-navy-900 text-sm">{selectedLawyer.state_bar_council}</span></div>
                <div><span className="text-slate-400 block font-medium">Languages Fluent:</span><span className="font-semibold text-slate-700">{(selectedLawyer.languages || []).join(', ')}</span></div>
                <div><span className="text-slate-400 block font-medium">Standard Consultation Fee:</span><span className="font-bold text-navy-900 text-sm">₹{Number(selectedLawyer.consultation_fee).toFixed(0)} / session</span></div>
              </div>
            </Card>
            <Card className="p-6 sm:p-8 space-y-4">
              <h2 className="text-lg font-bold text-navy-900 border-b border-slate-100 pb-2">Core Practice Areas</h2>
              <div className="flex flex-wrap gap-2 pt-1">
                {(selectedLawyer.practice_areas || []).map((area, idx) => (
                  <div key={idx} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-navy-50 text-navy-900 text-xs font-semibold border border-navy-100">
                    <Scale className="w-3.5 h-3.5 text-gold-500" /><span>{area}</span>
                  </div>
                ))}
              </div>
            </Card>
            <Card className="p-6 sm:p-8 space-y-3 bg-slate-50/70 border-slate-200">
              <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm"><ShieldCheck className="w-5 h-5" /> Verified Legal Practitioner</div>
              <p className="text-xs text-slate-500 leading-relaxed">
                This advocate's credentials and enrollment status have been authenticated against the State Bar Council directory in accordance with the Advocates Act, 1961.
              </p>
            </Card>
          </div>
          <div className="lg:col-span-5">
            <LawyerBookingCard
              fee={selectedLawyer.consultation_fee}
              successMessage={successMessage}
              bookingError={bookingError}
              bookingLoading={bookingLoading}
              consultationType={consultationType}
              setConsultationType={setConsultationType}
              selectedDate={selectedDate}
              setSelectedDate={setSelectedDate}
              selectedSlot={selectedSlot}
              setSelectedSlot={setSelectedSlot}
              notes={notes}
              setNotes={setNotes}
              onBook={handleBook}
            />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default LawyerDetailPage;
