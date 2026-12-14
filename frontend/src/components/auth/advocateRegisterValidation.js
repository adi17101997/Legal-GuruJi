import * as Yup from 'yup';

export const STATE_BAR_COUNCILS = [
  'Bar Council of Delhi', 'Bar Council of Maharashtra & Goa', 'Bar Council of Karnataka',
  'Bar Council of West Bengal', 'Bar Council of Tamil Nadu & Puducherry', 'Bar Council of Uttar Pradesh',
  'Bar Council of Punjab & Haryana', 'Bar Council of Gujarat', 'Bar Council of Rajasthan',
  'Bar Council of Kerala', 'Bar Council of Bihar', 'Bar Council of Madhya Pradesh',
  'Bar Council of Andhra Pradesh', 'Bar Council of Telangana',
];

export const advocateRegisterSchema = Yup.object({
  full_name: Yup.string()
    .trim()
    .min(2, 'Full name must be at least 2 characters')
    .max(100, 'Full name cannot exceed 100 characters')
    .matches(/^[A-Za-z.\s'-]+$/, 'Full name can only contain letters, spaces, dots, and hyphens')
    .required('Full name is required as per Bar records'),
  email: Yup.string()
    .trim()
    .matches(
      /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.(com|in|org|net|edu|gov|co\.in|org\.in|ac\.in|gov\.in|nic\.in|io|co|us|uk|info|biz|me|ai|dev|tech|law)$/i,
      'Please enter a valid email address with a recognized domain (e.g. advocate@gmail.com or name@example.in)'
    )
    .required('Email is required'),
  phone: Yup.string().matches(/^\d{10}$/, 'Mobile number must be exactly 10 digits').required('Contact mobile number is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .max(64, 'Password cannot exceed 64 characters')
    .matches(/^(?=.*[A-Za-z])(?=.*\d)/, 'Password must contain at least one letter and one number')
    .required('Password is required'),
  bar_council_enrollment_number: Yup.string()
    .trim()
    .min(3, 'Enter a valid Bar Council enrollment number')
    .matches(/^[A-Za-z0-9/\- ]{3,30}$/, 'Invalid format (e.g. D/1428/2014)')
    .required('Bar Council Enrollment Number is mandatory (e.g. D/1428/2014)'),
  state_bar_council: Yup.string().required('State Bar Council is required'),
  experience_years: Yup.number().typeError('Experience must be a number').min(0).max(70).required('Years of experience is required'),
  city: Yup.string().trim().min(2).max(80).required('Chamber/Office City is required'),
  state: Yup.string().required('State / UT is required'),
  consultation_fee: Yup.number().typeError('Fee must be a number').min(0).max(500000).required('Consultation fee is required'),
  practice_areas: Yup.array().min(1, 'Select at least one practice area'),
});
