import React, { useState } from 'react';
import { Mail, Clock } from 'lucide-react';
import axiosInstance from '../../services/axiosInstance';
import Badge from '../../components/common/Badge';
import BrandName from '../../components/common/BrandName';
import ContactFormCard from '../../components/contact/ContactFormCard';

const ContactPage = () => {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    try {
      setError(null);
      await axiosInstance.post('/contact', values);
      setSubmitted(true);
      resetForm();
    } catch (err) {
      setError(err.message || 'Failed to submit contact message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans py-12">
      <section className="text-white py-12 border-b border-slate-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <Badge variant="warning" size="sm">Platform Helpdesk</Badge>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white font-serif">Contact <BrandName /> Helpdesk</h1>
          <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto">
            Have questions about statutory research, advocate verification, or platform governance? Our desk is here to assist.
          </p>
        </div>
      </section>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 flex-1 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 text-white border border-slate-800 space-y-6 shadow-2xl">
              <h2 className="text-xl font-bold text-white font-serif">Support & Grievance Desk</h2>
              <p className="text-xs text-slate-300 leading-relaxed">
                For urgent matters regarding ongoing court dates or priority legal assistance requests, please ensure you have your Legal Request Tracking ID ready.
              </p>
              <div className="space-y-4 pt-2 text-xs text-slate-300">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white block">Electronic Correspondence:</span>
                    <span>support@legalguruji.in &bull; founder@legalguruji.in</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white block">Support Hours:</span>
                    <span>Monday - Saturday: 09:30 AM - 07:00 PM IST</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactFormCard submitted={submitted} setSubmitted={setSubmitted} error={error} onSubmit={handleSubmit} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default ContactPage;
