import * as Yup from 'yup';

export const buildRegisterSchema = (selectedRole) =>
  Yup.object({
    full_name: Yup.string()
      .trim()
      .min(2, 'Full name must be at least 2 characters')
      .max(100, 'Full name cannot exceed 100 characters')
      .matches(/^[A-Za-z.\s'-]+$/, 'Full name can only contain letters, spaces, dots, and hyphens')
      .required('Full name is required'),
    email: Yup.string()
      .trim()
      .matches(
        /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.(com|in|org|net|edu|gov|co\.in|org\.in|ac\.in|gov\.in|nic\.in|io|co|us|uk|info|biz|me|ai|dev|tech|law)$/i,
        'Please enter a valid email address with a recognized domain (e.g. name@gmail.com or name@example.in)'
      )
      .required('Email is required'),
    phone: Yup.string()
      .matches(/^\d{10}$/, 'Mobile number must be exactly 10 digits')
      .required('Mobile number is required'),
    state: Yup.string().required('State / UT is required'),
    city: Yup.string()
      .trim()
      .min(2, 'City must be at least 2 characters')
      .max(80, 'City name is too long')
      .required('City is required'),
    password: Yup.string()
      .min(6, 'Password must be at least 6 characters')
      .max(64, 'Password cannot exceed 64 characters')
      .matches(/^(?=.*[A-Za-z])(?=.*\d)/, 'Password must contain at least one letter and one number')
      .required('Password is required'),
    confirm_password: Yup.string()
      .oneOf([Yup.ref('password'), null], 'Passwords must match')
      .required('Confirm password is required'),
    captcha_text: Yup.string()
      .trim()
      .min(4, 'Enter the CAPTCHA code shown above')
      .required('CAPTCHA verification is mandatory'),
    ...(selectedRole === 'LAWYER' && {
      bar_council_enrollment_number: Yup.string()
        .trim()
        .min(3, 'Enter a valid Bar Council enrollment number')
        .matches(/^[A-Za-z0-9/\- ]{3,30}$/, 'Invalid Bar Council enrollment format (e.g. D/1428/2014)')
        .required('Bar Council enrollment number is required'),
      state_bar_council: Yup.string().required('State Bar Council is required'),
      experience_years: Yup.number().typeError('Experience must be a number').min(0).max(70).required('Years of experience is required'),
      consultation_fee: Yup.number().typeError('Fee must be a number').min(0).max(500000).required('Consultation fee is required'),
      practice_areas: Yup.array().min(1, 'Select at least one practice area'),
      practice_courts: Yup.array().min(1, 'Select at least one practice court'),
      bci_rule_36_accepted: Yup.boolean().oneOf([true], 'You must accept the Bar Council of India Rule 36 declaration'),
    }),
  });
