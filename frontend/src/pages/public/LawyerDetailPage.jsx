import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  MapPin,
  Scale,
  Award,
  Calendar,
  Clock,
  Video,
  Phone,
  ShieldCheck,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { fetchLawyerDetailRequest } from '../../store/slices/lawyerSlice';
import { bookAppointmentRequest, clearAppointmentMessages } from '../../store/slices/appointmentSlice';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import FormField from '../../components/common/FormField';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';

const LawyerDetailPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { selectedLawyer, loading } = useSelector((state) => state.lawyer);
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const { loading: bookingLoading, successMessage, error: bookingError } = useSelector(
    (state) => state.appointments
  );

  const [selectedDate, setSelectedDate] = useState(
    new Date(Date.now() + 86400000).toISOString().split('T')[0] // Tomorrow default
  );
  const [selectedSlot, setSelectedSlot] = useState('11:00');
  const [consultationType, setConsultationType] = useState('ONLINE_VIDEO');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    dispatch(fetchLawyerDetailRequest(id));
    return () => {
      dispatch(clearAppointmentMessages());
    };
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
    const endHour = hour + Math.floor(endMinutes / 60);
    const endFormatted = `${String(endHour).padStart(2, '0')}:${String(endMinutes % 60).padStart(2, '0')}`;

    dispatch(
      bookAppointmentRequest({
        lawyer_id: Number(id),
        appointment_date: selectedDate,
        start_time: selectedSlot,
        end_time: endFormatted,
        consultation_type: consultationType,
        notes,
      })
    );
  };

  const sampleSlots = ['10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '16:00', '17:00'];

  if (loading || !selectedLawyer) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <LoadingSpinner text="Loading advocate profile..." />
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navbar />

      {/* Header Banner */}
      <section className="bg-navy-950 text-white py-12 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            <img
              src={selectedLawyer.user?.avatar_url || 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=300'}
              alt={selectedLawyer.user?.full_name}
              className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl object-cover border-4 border-gold-500/40 shadow-xl"
            />
            <div className="space-y-2 text-center md:text-left flex-1">
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
                <Badge variant="success" size="sm">
                  <ShieldCheck className="w-3.5 h-3.5 mr-1" /> {selectedLawyer.state_bar_council}
                </Badge>
                <Badge variant="gold" size="sm">
                  {selectedLawyer.experience_years} Years Experience
                </Badge>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
                {selectedLawyer.user?.full_name}
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 flex items-center justify-center md:justify-start gap-1">
                <MapPin className="w-4 h-4 text-gold-400" /> {selectedLawyer.office_address || `${selectedLawyer.city}, ${selectedLawyer.state}`}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Profile Details & Booking Column */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Profile Details (7 Cols) */}
          <div className="lg:col-span-7 space-y-8">
            {/* Bio & Professional Summary */}
            <Card className="p-6 sm:p-8 space-y-4">
              <h2 className="text-lg font-bold text-navy-900 border-b border-slate-100 pb-2">
                Professional Overview & Background
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {selectedLawyer.bio || 'Advocate practicing before High Courts and District Tribunals in India.'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100 text-xs">
                <div>
                  <span className="text-slate-400 block font-medium">Bar Council Enrollment:</span>
                  <span className="font-mono font-bold text-navy-900 text-sm">
                    {selectedLawyer.bar_council_enrollment_number}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block font-medium">Primary State Council:</span>
                  <span className="font-bold text-navy-900 text-sm">
                    {selectedLawyer.state_bar_council}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block font-medium">Languages Fluent:</span>
                  <span className="font-semibold text-slate-700">
                    {(selectedLawyer.languages || []).join(', ')}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block font-medium">Standard Consultation Fee:</span>
                  <span className="font-bold text-navy-900 text-sm">
                    ₹{Number(selectedLawyer.consultation_fee).toFixed(0)} / session
                  </span>
                </div>
              </div>
            </Card>

            {/* Practice Areas */}
            <Card className="p-6 sm:p-8 space-y-4">
              <h2 className="text-lg font-bold text-navy-900 border-b border-slate-100 pb-2">
                Core Practice Areas
              </h2>
              <div className="flex flex-wrap gap-2 pt-1">
                {(selectedLawyer.practice_areas || []).map((area, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-navy-50 text-navy-900 text-xs font-semibold border border-navy-100"
                  >
                    <Scale className="w-3.5 h-3.5 text-gold-500" />
                    <span>{area}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Verification Credentials */}
            <Card className="p-6 sm:p-8 space-y-3 bg-slate-50/70 border-slate-200">
              <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm">
                <ShieldCheck className="w-5 h-5" /> Verified Legal Practitioner
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                This advocate's credentials and enrollment status have been authenticated against the State Bar Council directory in accordance with the Advocates Act, 1961.
              </p>
            </Card>
          </div>

          {/* Right Consultation Booking Card (5 Cols) */}
          <div className="lg:col-span-5">
            <Card className="p-6 sm:p-8 border-gold-400/50 shadow-xl sticky top-24 space-y-6">
              <div>
                <span className="text-xs font-bold text-gold-600 uppercase tracking-widest">
                  Direct Consultation
                </span>
                <h3 className="text-xl font-extrabold text-navy-900 mt-1">
                  Schedule Legal Consultation
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Fee: <span className="font-bold text-navy-900 text-sm">₹{Number(selectedLawyer.consultation_fee).toFixed(0)}</span> (30-minute dedicated consultation)
                </p>
              </div>

              {successMessage ? (
                <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-2xl text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                  <h4 className="text-sm font-bold text-emerald-900">
                    Consultation Scheduled Successfully!
                  </h4>
                  <p className="text-xs text-emerald-700">
                    Your appointment has been confirmed. You can access the meeting room link and manage consultation in your dashboard.
                  </p>
                  <Link to="/app/appointments">
                    <Button variant="primary" size="sm" className="mt-2">
                      View in My Appointments
                    </Button>
                  </Link>
                </div>
              ) : (
                <form onSubmit={handleBook} className="space-y-4">
                  {bookingError && (
                    <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                      <span>{bookingError}</span>
                    </div>
                  )}

                  {/* Consultation Mode */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Consultation Mode:
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setConsultationType('ONLINE_VIDEO')}
                        className={`p-2.5 rounded-lg border text-xs font-medium flex items-center justify-center gap-1.5 transition-all ${
                          consultationType === 'ONLINE_VIDEO'
                            ? 'border-navy-900 bg-navy-900 text-white font-bold'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <Video className="w-4 h-4 text-gold-400" /> Online Video
                      </button>
                      <button
                        type="button"
                        onClick={() => setConsultationType('PHONE')}
                        className={`p-2.5 rounded-lg border text-xs font-medium flex items-center justify-center gap-1.5 transition-all ${
                          consultationType === 'PHONE'
                            ? 'border-navy-900 bg-navy-900 text-white font-bold'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <Phone className="w-4 h-4 text-gold-400" /> Phone Call
                      </button>
                    </div>
                  </div>

                  {/* Date Picker */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Select Consultation Date:
                    </label>
                    <input
                      type="date"
                      min={new Date().toISOString().split('T')[0]}
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-navy-600 bg-white"
                      required
                    />
                  </div>

                  {/* Time Slot Picker */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Available Time Slots:
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {sampleSlots.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedSlot(slot)}
                          className={`py-2 px-1 rounded-lg border text-xs font-semibold transition-all ${
                            selectedSlot === slot
                              ? 'border-gold-500 bg-gold-500 text-white shadow-xs'
                              : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Notes / Agenda */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Brief Agenda / Matter Summary:
                    </label>
                    <textarea
                      rows={3}
                      placeholder="e.g. Need legal opinion regarding civil injunction hearing..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-navy-600 bg-white"
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="gold"
                    size="md"
                    isLoading={bookingLoading}
                    className="w-full font-bold shadow-gold mt-2"
                  >
                    Confirm & Book Consultation
                  </Button>
                </form>
              )}
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default LawyerDetailPage;
