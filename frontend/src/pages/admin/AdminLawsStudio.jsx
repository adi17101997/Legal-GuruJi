import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Plus } from 'lucide-react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { fetchLawsRequest, createLawRequest, createSectionRequest } from '../../store/slices/lawSlice';
import { fetchCategoriesRequest } from '../../store/slices/legalCategorySlice';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import Pagination from '../../components/common/Pagination';
import { AddActModal, AddSectionModal, BulkIngestModal } from '../../components/admin/AdminLawsModals';
import axiosInstance from '../../services/axiosInstance';

const SIZE = 10;

const AdminLawsStudio = () => {
  const dispatch = useDispatch();
  const [page, setPage] = useState(0);
  const [lawModalOpen, setLawModalOpen] = useState(false);
  const [sectionModalOpen, setSectionModalOpen] = useState(false);
  const [ingestModalOpen, setIngestModalOpen] = useState(false);
  const [ingestJson, setIngestJson] = useState('');
  const [ingestStatus, setIngestStatus] = useState('');
  const [selectedLawId, setSelectedLawId] = useState(null);

  const { laws, total, meta } = useSelector((state) => state.laws);
  const { categories } = useSelector((state) => state.legalCategories);

  useEffect(() => { dispatch(fetchLawsRequest({ page, size: SIZE })); }, [dispatch, page]);
  useEffect(() => { dispatch(fetchCategoriesRequest({ all: true })); }, [dispatch]);

  const handleBulkIngest = async (e) => {
    e.preventDefault();
    setIngestStatus('Ingesting...');
    try {
      const res = await axiosInstance.post('/pan-india/ingest', JSON.parse(ingestJson));
      setIngestStatus(`Success: ${JSON.stringify(res?.data || res)}`);
      dispatch(fetchLawsRequest({ page, size: SIZE }));
    } catch (err) {
      setIngestStatus(`Error: ${err.response?.data?.message || err.message}`);
    }
  };

  const lawFormik = useFormik({
    initialValues: { title: '', short_name: '', year: new Date().getFullYear(), act_number: '', legal_category_id: 1, description: '', objective_preamble: '' },
    validationSchema: Yup.object({
      title: Yup.string().required('Act title is required'),
      year: Yup.number().required('Year of enactment is required'),
      description: Yup.string().required('Description is required'),
    }),
    onSubmit: (values, { resetForm }) => { dispatch(createLawRequest(values)); resetForm(); setLawModalOpen(false); },
  });

  const sectionFormik = useFormik({
    initialValues: { section_number: '', title: '', statutory_text: '', layman_explanation: '', practical_examples: '', punishment_or_remedy: '', is_cognizable: false, is_bailable: true },
    validationSchema: Yup.object({
      section_number: Yup.string().required('Section number is required'),
      title: Yup.string().required('Section title is required'),
      statutory_text: Yup.string().required('Bare act text is required'),
      layman_explanation: Yup.string().required('Layman explanation is required'),
    }),
    onSubmit: (values, { resetForm }) => { dispatch(createSectionRequest({ ...values, law_id: selectedLawId })); resetForm(); setSectionModalOpen(false); },
  });

  return (
    <DashboardLayout title="Statutory Laws & Bare Acts Studio">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white font-serif">Statutory Laws &amp; Bare Acts Registry</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">Author, structure, and maintain Indian bare acts, chapters, and layman-friendly statutory explanations.</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="secondary" onClick={() => setIngestModalOpen(true)}>Bulk JSON / India Code Ingest</Button>
            <Button variant="primary" onClick={() => setLawModalOpen(true)} className="shadow-lg shadow-amber-500/20">
              <Plus className="w-4 h-4 mr-1.5" /> Add New Act
            </Button>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm dark:shadow-2xl">
          <div className="p-6 border-b border-slate-200 dark:border-slate-800">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white font-serif">Enacted Statutes ({laws.length})</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-700 dark:text-slate-300">
              <thead className="bg-slate-100 dark:bg-slate-950 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="px-6 py-4">Statute Title</th>
                  <th className="px-6 py-4">Short Name / Number</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Year</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {laws.map((law) => (
                  <tr key={law.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-bold text-slate-900 dark:text-white">{law.title}</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">{law.description}</div>
                    </td>
                    <td className="px-6 py-4 font-mono text-amber-600 dark:text-amber-400 text-xs font-bold">{law.short_name || law.act_number || '—'}</td>
                    <td className="px-6 py-4"><Badge variant="warning">{law.category?.name || 'General'}</Badge></td>
                    <td className="px-6 py-4 font-mono text-xs text-slate-600 dark:text-slate-300">{law.year}</td>
                    <td className="px-6 py-4 text-right">
                      <Button variant="outline" size="sm" onClick={() => { setSelectedLawId(law.id); setSectionModalOpen(true); }}>
                        <Plus className="w-3.5 h-3.5 mr-1" /> Add Section
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <Pagination meta={meta} page={page} size={SIZE} total={total} onPageChange={setPage} />
        <AddActModal isOpen={lawModalOpen} onClose={() => setLawModalOpen(false)} formik={lawFormik} categories={categories} />
        <AddSectionModal isOpen={sectionModalOpen} onClose={() => setSectionModalOpen(false)} formik={sectionFormik} />
        <BulkIngestModal isOpen={ingestModalOpen} onClose={() => setIngestModalOpen(false)} ingestJson={ingestJson} setIngestJson={setIngestJson} ingestStatus={ingestStatus} onSubmit={handleBulkIngest} />
      </div>
    </DashboardLayout>
  );
};

export default AdminLawsStudio;
