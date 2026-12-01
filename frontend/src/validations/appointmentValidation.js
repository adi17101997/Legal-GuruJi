import * as Yup from 'yup';

export const appointmentBookingSchema = Yup.object().shape({
  lawyer_id: Yup.number().required('Lawyer is required'),
  appointment_date: Yup.date().required('Appointment date is required'),
  start_time: Yup.string().required('Start time slot is required'),
  end_time: Yup.string().required('End time slot is required'),
  consultation_type: Yup.string()
    .oneOf(['ONLINE_VIDEO', 'PHONE', 'IN_PERSON'])
    .required('Consultation type is required'),
  notes: Yup.string().max(500, 'Notes cannot exceed 500 characters'),
});
