import React from 'react';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { CheckCircle2, Send } from 'lucide-react';
import FormField from '../common/FormField';
import Button from '../common/Button';

const contactValidationSchema = Yup.object().shape({
  name: Yup.string().min(2, 'Name is too short').required('Full name is required'),
  email: Yup.string().email('Invalid email').required('Email address is required'),
  phone: Yup.string().matches(/^[0-9+ -]{8,20}$/, 'Valid phone required'),
  subject: Yup.string().min(3, 'Subject too short').required('Subject is required'),
  message: Yup.string().min(10, 'Message is too short').required('Message is required'),
});

const ContactFormCard = ({ submitted, setSubmitted, error, onSubmit }) => (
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
        initialValues={{ name: '', email: '', phone: '', subject: '', message: '' }}
        validationSchema={contactValidationSchema}
        onSubmit={onSubmit}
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
              <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-xs text-red-400">{error}</div>
            )}
            <FormField label="Your Full Name" name="name" placeholder="e.g. Ramesh Chandra" {...getFieldProps('name')} error={errors.name} touched={touched.name} required />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField label="Email Address" name="email" type="email" placeholder="you@example.com" {...getFieldProps('email')} error={errors.email} touched={touched.email} required />
              <FormField label="Phone Number" name="phone" placeholder="+91 9876543210" {...getFieldProps('phone')} error={errors.phone} touched={touched.phone} />
            </div>
            <FormField label="Subject" name="subject" placeholder="e.g. Inquiry regarding Advocate Verification or Bare Act Reference" {...getFieldProps('subject')} error={errors.subject} touched={touched.subject} required />
            <FormField label="Message" name="message" as="textarea" rows={4} placeholder="Please write your inquiry here..." {...getFieldProps('message')} error={errors.message} touched={touched.message} required />
            <Button type="submit" variant="primary" size="md" isLoading={isSubmitting} className="w-full sm:w-auto">
              Submit Message <Send className="w-4 h-4 ml-1.5" />
            </Button>
          </Form>
        )}
      </Formik>
    )}
  </div>
);

export default ContactFormCard;
