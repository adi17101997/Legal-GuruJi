import * as Yup from 'yup';

export const legalRequestStepSchemas = [
  // Step 1: Category
  Yup.object().shape({
    legal_category_id: Yup.number()
      .required('Please select a legal category that best matches your problem'),
  }),

  // Step 2: Problem Description
  Yup.object().shape({
    title: Yup.string()
      .min(5, 'Title must be at least 5 characters')
      .max(200, 'Title is too long')
      .required('Brief summary or subject is required'),
    description: Yup.string()
      .min(20, 'Please describe your legal problem in at least 20 characters')
      .required('Detailed description is required'),
  }),

  // Step 3: Location & Date
  Yup.object().shape({
    state: Yup.string().required('State is required'),
    city: Yup.string().required('City is required'),
    incident_date: Yup.date().nullable(),
  }),

  // Step 4: Legal Questionnaire
  Yup.object().shape({
    has_fir: Yup.boolean(),
    has_court_case: Yup.boolean(),
    has_legal_notice: Yup.boolean(),
    is_urgent: Yup.boolean(),
  }),

  // Step 5: Document Upload (optional in wizard)
  Yup.object().shape({}),

  // Step 6: Contact Information
  Yup.object().shape({
    contact_name: Yup.string().required('Contact person name is required'),
    contact_phone: Yup.string()
      .matches(/^[0-9+ -]{8,20}$/, 'Valid phone number required')
      .required('Phone number is required'),
    contact_email: Yup.string()
      .email('Valid email required')
      .required('Email address is required'),
  }),
];

export const completeLegalRequestSchema = Yup.object().shape({
  legal_category_id: Yup.number().required('Legal category is required'),
  title: Yup.string().min(5).max(200).required('Title is required'),
  description: Yup.string().min(20).required('Description is required'),
  state: Yup.string().required('State is required'),
  city: Yup.string().required('City is required'),
  contact_name: Yup.string().required('Contact name is required'),
  contact_phone: Yup.string().required('Contact phone is required'),
  contact_email: Yup.string().email().required('Contact email is required'),
});
