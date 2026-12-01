import * as Yup from 'yup';

export const loginSchema = Yup.object().shape({
  email: Yup.string()
    .email('Please enter a valid email address')
    .required('Email address is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
});

export const registerSchema = Yup.object().shape({
  full_name: Yup.string()
    .min(2, 'Name is too short')
    .max(100, 'Name is too long')
    .required('Full name is required'),
  email: Yup.string()
    .email('Please enter a valid email address')
    .required('Email address is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
  confirm_password: Yup.string()
    .oneOf([Yup.ref('password'), null], 'Passwords must match')
    .required('Please confirm your password'),
  phone: Yup.string()
    .matches(/^[0-9+ -]{8,20}$/, 'Please enter a valid phone number')
    .required('Phone number is required'),
  role: Yup.string()
    .oneOf(['CLIENT', 'LAWYER'], 'Please select a valid role')
    .required('Please select whether you are a Client or Lawyer'),
  city: Yup.string().when('role', {
    is: 'CLIENT',
    then: (schema) => schema.required('City is required'),
  }),
  state: Yup.string().when('role', {
    is: 'CLIENT',
    then: (schema) => schema.required('State is required'),
  }),
  bar_council_enrollment_number: Yup.string().when('role', {
    is: 'LAWYER',
    then: (schema) => schema.required('Bar Council enrollment number is required'),
  }),
  state_bar_council: Yup.string().when('role', {
    is: 'LAWYER',
    then: (schema) => schema.required('State Bar Council is required'),
  }),
});
