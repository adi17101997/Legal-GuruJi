import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { Save, CheckCircle2 } from 'lucide-react';
import {
  fetchMyLawyerProfileRequest,
  updateLawyerProfileRequest,
  submitVerificationRequest,
  clearLawyerMessages,
} from '../../store/slices/lawyerSlice';
import { fetchCategoriesRequest } from '../../store/slices/legalCategorySlice';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import FormField from '../../components/common/FormField';
import { LawyerVerificationCard, LawyerTagsSelector } from '../../components/lawyer/LawyerProfileSections';

const lawyerProfileSchema = Yup.object().shape({
  bar_council_enrollment_number: Yup.string().required('Bar council enrollment number is required'),
  state_bar_council: Yup.string().required('State bar council is required'),
  experience_years: Yup.number().min(0).required('Years of experience required'),
  consultation_fee: Yup.number().min(0).required('Consultation fee required'),
  bio: Yup.string().max(1000),
  office_address: Yup.string(),
  city: Yup.string().required('City is required'),
  state: Yup.string().required('State is required'),
});

const LawyerProfile = () => {
  const dispatch = useDispatch();
  const { myProfile, loading, successMessage, error } = useSelector((state) => state.lawyer);
  const { categories } = useSelector((state) => state.legalCategory);
  const [selectedPracticeAreas, setSelectedPracticeAreas] = useState([]);
  const [selectedLanguages, setSelectedLanguages] = useState([]);
  const [verificationFile, setVerificationFile] = useState(null);

  useEffect(() => {
    dispatch(fetchMyLawyerProfileRequest());
    dispatch(fetchCategoriesRequest({ all: true }));
    return () => { dispatch(clearLawyerMessages()); };
  }, [dispatch]);

  useEffect(() => {
    if (myProfile) {
      setSelectedPracticeAreas(myProfile.practice_areas || []);
      setSelectedLanguages(myProfile.languages || []);
    }
  }, [myProfile]);

  const handleUpdate = (values) => {
    dispatch(updateLawyerProfileRequest({ ...values, practice_areas: selectedPracticeAreas, languages: selectedLanguages }));
  };

  const handlePracticeAreaToggle = (area) => {
    setSelectedPracticeAreas((prev) => (prev.includes(area) ? prev.filter((a) => a !== area) : [...prev, area]));
  };

  const handleVerificationSubmit = (e) => {
    e.preventDefault();
    if (!verificationFile) return;
    const formData = new FormData();
    formData.append('document', verificationFile);
    formData.append('document_type', 'BAR_ID_CARD');
    dispatch(submitVerificationRequest(formData));
    setVerificationFile(null);
  };

  return (
    <DashboardLayout title="Lawyer Profile & Bar Verification">
      <div className="max-w-4xl space-y-6">
        {successMessage && (
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" /> {successMessage}
          </div>
        )}
        {error && (
          <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800 font-semibold">{error}</div>
        )}

        <LawyerVerificationCard
          status={myProfile?.verification_status}
          verificationFile={verificationFile}
          setVerificationFile={setVerificationFile}
          onSubmit={handleVerificationSubmit}
        />

        <Card className="p-6 sm:p-10 space-y-6">
          <Formik
            initialValues={{
              bar_council_enrollment_number: myProfile?.bar_council_enrollment_number || '',
              state_bar_council: myProfile?.state_bar_council || '',
              experience_years: myProfile?.experience_years || 0,
              consultation_fee: myProfile?.consultation_fee || 0,
              bio: myProfile?.bio || '',
              office_address: myProfile?.office_address || '',
              city: myProfile?.city || '',
              state: myProfile?.state || '',
            }}
            enableReinitialize
            validationSchema={lawyerProfileSchema}
            onSubmit={handleUpdate}
          >
            {({ errors, touched, getFieldProps }) => (
              <Form className="space-y-4">
                <h3 className="text-base font-bold text-navy-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
                  Advocate Chamber Details
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField label="Bar Council Enrollment Number" name="bar_council_enrollment_number" {...getFieldProps('bar_council_enrollment_number')} error={errors.bar_council_enrollment_number} touched={touched.bar_council_enrollment_number} required />
                  <FormField label="State Bar Council" name="state_bar_council" {...getFieldProps('state_bar_council')} error={errors.state_bar_council} touched={touched.state_bar_council} required />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField label="Years of Experience in Litigation" name="experience_years" type="number" {...getFieldProps('experience_years')} error={errors.experience_years} touched={touched.experience_years} required />
                  <FormField label="Consultation Fee (₹ per session)" name="consultation_fee" type="number" {...getFieldProps('consultation_fee')} error={errors.consultation_fee} touched={touched.consultation_fee} required />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField label="City / District" name="city" {...getFieldProps('city')} error={errors.city} touched={touched.city} required />
                  <FormField label="State / Union Territory" name="state" {...getFieldProps('state')} error={errors.state} touched={touched.state} required />
                </div>
                <FormField label="Chamber / Office Address" name="office_address" {...getFieldProps('office_address')} error={errors.office_address} touched={touched.office_address} />
                <FormField label="Professional Bio & Courts of Practice" name="bio" as="textarea" rows={4} {...getFieldProps('bio')} error={errors.bio} touched={touched.bio} />
                <LawyerTagsSelector
                  categories={categories}
                  selectedPracticeAreas={selectedPracticeAreas}
                  onTogglePracticeArea={handlePracticeAreaToggle}
                  selectedLanguages={selectedLanguages}
                  setSelectedLanguages={setSelectedLanguages}
                />
                <div className="pt-4 border-t border-slate-100">
                  <Button type="submit" variant="primary" size="md" isLoading={loading} className="font-bold">
                    <Save className="w-4 h-4 mr-1.5" /> Update Chamber Profile
                  </Button>
                </div>
              </Form>
            )}
          </Formik>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default LawyerProfile;
