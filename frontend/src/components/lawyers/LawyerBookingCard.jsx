import React from 'react';
import { Link } from 'react-router-dom';
import { Video, Phone, CheckCircle2, AlertCircle } from 'lucide-react';
import Card from '../common/Card';
import Button from '../common/Button';

const SAMPLE_SLOTS = ['10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '16:00', '17:00'];

const LawyerBookingCard = ({
  fee,
  successMessage,
  bookingError,
  bookingLoading,
  consultationType,
  setConsultationType,
  selectedDate,
  setSelectedDate,
  selectedSlot,
  setSelectedSlot,
  notes,
  setNotes,
  onBook,
}) => (
  <Card className="p-6 sm:p-8 border-gold-400/50 shadow-xl sticky top-24 space-y-6">
    <div>
      <span className="text-xs font-bold text-gold-600 uppercase tracking-widest">Direct Consultation</span>
      <h3 className="text-xl font-extrabold text-navy-900 mt-1">Schedule Legal Consultation</h3>
      <p className="text-xs text-slate-500 mt-1">
        Fee: <span className="font-bold text-navy-900 text-sm">₹{Number(fee).toFixed(0)}</span> (30-minute dedicated consultation)
      </p>
    </div>

    {successMessage ? (
      <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-2xl text-center space-y-3">
        <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
        <h4 className="text-sm font-bold text-emerald-900">Consultation Scheduled Successfully!</h4>
        <p className="text-xs text-emerald-700">
          Your appointment has been confirmed. You can access the meeting room link and manage consultation in your dashboard.
        </p>
        <Link to="/app/appointments">
          <Button variant="primary" size="sm" className="mt-2">View in My Appointments</Button>
        </Link>
      </div>
    ) : (
      <form onSubmit={onBook} className="space-y-4">
        {bookingError && (
          <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{bookingError}</span>
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">Consultation Mode:</label>
          <div className="grid grid-cols-2 gap-2">
            {[
              { value: 'ONLINE_VIDEO', label: 'Online Video', Icon: Video },
              { value: 'PHONE', label: 'Phone Call', Icon: Phone },
            ].map(({ value, label, Icon }) => (
              <button
                key={value}
                type="button"
                onClick={() => setConsultationType(value)}
                className={`p-2.5 rounded-lg border text-xs font-medium flex items-center justify-center gap-1.5 transition-all ${
                  consultationType === value
                    ? 'border-navy-900 bg-navy-900 text-white font-bold'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Icon className="w-4 h-4 text-gold-400" /> {label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">Select Consultation Date:</label>
          <input
            type="date"
            min={new Date().toISOString().split('T')[0]}
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-navy-600 bg-white"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">Available Time Slots:</label>
          <div className="grid grid-cols-3 gap-2">
            {SAMPLE_SLOTS.map((slot) => (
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

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">Brief Agenda / Matter Summary:</label>
          <textarea
            rows={3}
            placeholder="e.g. Need legal opinion regarding civil injunction hearing..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-navy-600 bg-white"
          />
        </div>

        <Button type="submit" variant="gold" size="md" isLoading={bookingLoading} className="w-full font-bold shadow-gold mt-2">
          Confirm & Book Consultation
        </Button>
      </form>
    )}
  </Card>
);

export default LawyerBookingCard;
