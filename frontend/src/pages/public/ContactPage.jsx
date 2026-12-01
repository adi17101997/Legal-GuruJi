import React, { useState } from 'react';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { Mail, MapPin, Phone, CheckCircle2, MessageSquare, Clock, Send } from 'lucide-react';
import axiosInstance from '../../services/axiosInstance';
import FormField from '../../components/common/FormField';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';

const contactValidationSchema = Yup.object().shape({
  name: Yup.string().min(2, 'Name is too short').required('Full name is required'),
  email: Yup.string().email('Invalid email').required('Email address is required'),
  phone: Yup.string().matches(/^[0-9+ -]{8,20}$/, 'Valid phone required'),
  subject: Yup.string().min(3, 'Subject too short').required('Subject is required'),
  message: Yup.string().min(10, 'Message is too short').required('Message is required'),
});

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
      {/* Header */}
      <section className="text-white py-12 border-b border-slate-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <Badge variant="warning" size="sm">
            Platform Helpdesk
          </Badge>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white font-serif">
            Contact LegalGuruji Helpdesk
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto">
            Have questions about statutory research, advocate verification, or platform governance? Our desk is here to assist.
          </p>
        </div>
      </section>

      {/* Main Form & Info */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 flex-1 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Info Side (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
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

          {/* Form Side (7 Cols) */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-10 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl space-y-6">
              {submitted ? (
                <div className="p-8 text-center space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
                  <h3 className="text-lg font-bold text-white font-serif">Message Received</h3>
                  <p className="text-xs text-slate-300">
                    Thank you for getting in touch. Our support desk will review your inquiry and respond within 24 business hours.
                  </p>
                  <Button onClick={() => setSubmitted(false)} variant="secondary" size="sm">
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <Formik
                  initialValues={{
                    name: '',
                    email: '',
                    phone: '',
                    subject: '',
                    message: '',
                  }}
                  validationSchema={contactValidationSchema}
                  onSubmit={handleSubmit}
                >
                  {({ isSubmitting, errors, touched, getFieldProps }) => (
                    <Form className="space-y-4">
                      <div>
                        <h2 className="text-xl font-bold text-white font-serif">Send an Inquiry</h2>
                        <p className="text-xs text-slate-400 mt-0.5">
                          Please provide relevant coordinates and a clear description of your inquiry.
                        </p>
                      </div>

                      {error && (
                        <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-xs text-red-400">
                          {error}
                        </div>
                      )}

                      <FormField
                        label="Your Full Name"
                        name="name"
                        placeholder="e.g. Ramesh Chandra"
                        {...getFieldProps('name')}
                        error={errors.name}
                        touched={touched.name}
                        required
                      />

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <FormField
                          label="Email Address"
                          name="email"
                          type="email"
                          placeholder="you@example.com"
                          {...getFieldProps('email')}
                          error={errors.email}
                          touched={touched.email}
                          required
                        />

                        <FormField
                          label="Phone Number"
                          name="phone"
                          placeholder="+91 9876543210"
                          {...getFieldProps('phone')}
                          error={errors.phone}
                          touched={touched.phone}
                        />
                      </div>

                      <FormField
                        label="Subject"
                        name="subject"
                        placeholder="e.g. Inquiry regarding Advocate Verification or Bare Act Reference"
                        {...getFieldProps('subject')}
                        error={errors.subject}
                        touched={touched.subject}
                        required
                      />

                      <FormField
                        label="Message"
                        name="message"
                        as="textarea"
                        rows={4}
                        placeholder="Please write your inquiry here..."
                        {...getFieldProps('message')}
                        error={errors.message}
                        touched={touched.message}
                        required
                      />

                      <Button
                        type="submit"
                        variant="primary"
                        size="md"
                        isLoading={isSubmitting}
                        className="w-full sm:w-auto"
                      >
                        Submit Message <Send className="w-4 h-4 ml-1.5" />
                      </Button>
                    </Form>
                  )}
                </Formik>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ContactPage;
