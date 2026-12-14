import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Scale,
  Plus,
  Search,
  BookOpen,
  FileText,
  Trash2,
  Edit2,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { fetchLawsRequest, createLawRequest, createSectionRequest } from '../../store/slices/lawSlice';
import { fetchCategoriesRequest } from '../../store/slices/legalCategorySlice';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import FormField from '../../components/common/FormField';
import Pagination from '../../components/common/Pagination';
import axiosInstance from '../../services/axiosInstance';

const AdminLawsStudio = () => {
  const dispatch = useDispatch();
  const [page, setPage] = useState(0);
  const SIZE = 10;
  const [lawModalOpen, setLawModalOpen] = useState(false);
  const [sectionModalOpen, setSectionModalOpen] = useState(false);
  const [ingestModalOpen, setIngestModalOpen] = useState(false);
  const [ingestJson, setIngestJson] = useState('');
  const [ingestStatus, setIngestStatus] = useState('');
  const [selectedLawId, setSelectedLawId] = useState(null);

  const handleBulkIngest = async (e) => {
    e.preventDefault();
    setIngestStatus('Ingesting...');
    try {
      const parsed = JSON.parse(ingestJson);
      const res = await axiosInstance.post('/pan-india/ingest', parsed);
      setIngestStatus(`Success: ${JSON.stringify(res?.data || res)}`);
      dispatch(fetchLawsRequest());
    } catch (err) {
      setIngestStatus(`Error: ${err.response?.data?.message || err.message}`);
    }
  };

  const { laws, total, meta, loading } = useSelector((state) => state.laws);
  const { categories } = useSelector((state) => state.legalCategories);

  useEffect(() => {
    dispatch(fetchLawsRequest({ page, size: SIZE }));
  }, [dispatch, page]);

  useEffect(() => {
    dispatch(fetchCategoriesRequest({ all: true }));
  }, [dispatch]);

  const lawFormik = useFormik({
    initialValues: {
      title: '',
      short_name: '',
      year: new Date().getFullYear(),
      act_number: '',
      legal_category_id: 1,
      description: '',
      objective_preamble: '',
    },
    validationSchema: Yup.object({
      title: Yup.string().required('Act title is required'),
      year: Yup.number().required('Year of enactment is required'),
      description: Yup.string().required('Description is required'),
    }),
    onSubmit: (values, { resetForm }) => {
      dispatch(createLawRequest(values));
      resetForm();
      setLawModalOpen(false);
    },
  });

  const sectionFormik = useFormik({
    initialValues: {
      section_number: '',
      title: '',
      statutory_text: '',
      layman_explanation: '',
      practical_examples: '',
      punishment_or_remedy: '',
      is_cognizable: false,
      is_bailable: true,
    },
    validationSchema: Yup.object({
      section_number: Yup.string().required('Section number is required'),
      title: Yup.string().required('Section title is required'),
      statutory_text: Yup.string().required('Bare act text is required'),
      layman_explanation: Yup.string().required('Layman explanation is required'),
    }),
    onSubmit: (values, { resetForm }) => {
      dispatch(createSectionRequest({ ...values, law_id: selectedLawId }));
      resetForm();
      setSectionModalOpen(false);
    },
  });

  return (
    <DashboardLayout title="Statutory Laws & Bare Acts Studio">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white font-serif">
              Statutory Laws & Bare Acts Registry
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Author, structure, and maintain Indian bare acts, chapters, and layman-friendly statutory explanations.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="secondary" onClick={() => setIngestModalOpen(true)}>
              Bulk JSON / India Code Ingest
            </Button>
            <Button variant="primary" onClick={() => setLawModalOpen(true)} className="shadow-lg shadow-amber-500/20">
              <Plus className="w-4 h-4 mr-1.5" /> Add New Act
            </Button>
          </div>
        </div>

        {/* Laws Registry Table */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm dark:shadow-2xl">
          <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white font-serif">
              Enacted Statutes ({laws.length})
            </h3>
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
                    <td className="px-6 py-4 font-mono text-amber-600 dark:text-amber-400 text-xs font-bold">
                      {law.short_name || law.act_number || '—'}
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant="warning">{law.category?.name || 'General'}</Badge>
                    </td>
                    <td className="px-6 py-4 font-mono text-xs text-slate-600 dark:text-slate-300">{law.year}</td>
                    <td className="px-6 py-4 text-right">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setSelectedLawId(law.id);
                          setSectionModalOpen(true);
                        }}
                      >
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

        {/* Add Act Modal */}
        <Modal isOpen={lawModalOpen} onClose={() => setLawModalOpen(false)} title="Author New Statutory Act">
          <form onSubmit={lawFormik.handleSubmit} className="space-y-4 pt-2">
            <FormField
              label="Full Statutory Act Title"
              name="title"
              value={lawFormik.values.title}
              onChange={lawFormik.handleChange}
              error={lawFormik.touched.title && lawFormik.errors.title}
              placeholder="e.g. The Bharatiya Nyaya Sanhita, 2023"
              required
            />

            <div className="grid grid-cols-2 gap-4">
              <FormField
                label="Short Name / Acronym"
                name="short_name"
                value={lawFormik.values.short_name}
                onChange={lawFormik.handleChange}
                placeholder="e.g. BNS 2023"
              />
              <FormField
                label="Enactment Year"
                name="year"
                type="number"
                value={lawFormik.values.year}
                onChange={lawFormik.handleChange}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <FormField
                label="Act Number / Gazette Ref"
                name="act_number"
                value={lawFormik.values.act_number}
                onChange={lawFormik.handleChange}
                placeholder="e.g. Act No. 45 of 2023"
              />
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                  Legal Category
                </label>
                <select
                  name="legal_category_id"
                  value={lawFormik.values.legal_category_id}
                  onChange={lawFormik.handleChange}
                  className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-sm"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                Statutory Description
              </label>
              <textarea
                name="description"
                rows={3}
                value={lawFormik.values.description}
                onChange={lawFormik.handleChange}
                className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-sm"
                placeholder="Summary of this code..."
              />
            </div>

            <div className="pt-4 flex justify-end gap-3">
              <Button type="button" variant="secondary" onClick={() => setLawModalOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary">
                Save & Publish Act
              </Button>
            </div>
          </form>
        </Modal>

        {/* Add Section Modal */}
        <Modal isOpen={sectionModalOpen} onClose={() => setSectionModalOpen(false)} title="Author Statutory Section with Layman Explanation">
          <form onSubmit={sectionFormik.handleSubmit} className="space-y-4 pt-2">
            <div className="grid grid-cols-2 gap-4">
              <FormField
                label="Section / Article No."
                name="section_number"
                value={sectionFormik.values.section_number}
                onChange={sectionFormik.handleChange}
                placeholder="e.g. Section 103 / Article 21"
                required
              />
              <FormField
                label="Section Title"
                name="title"
                value={sectionFormik.values.title}
                onChange={sectionFormik.handleChange}
                placeholder="e.g. Punishment for Murder"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                Official Bare Act Statutory Text <span className="text-amber-500">*</span>
              </label>
              <textarea
                name="statutory_text"
                rows={4}
                value={sectionFormik.values.statutory_text}
                onChange={sectionFormik.handleChange}
                className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-mono text-xs"
                placeholder="Paste exact bare act wording..."
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-amber-600 dark:text-amber-300 uppercase tracking-wider mb-2">
                Plain English Layman Explanation (Crucial) <span className="text-amber-500">*</span>
              </label>
              <textarea
                name="layman_explanation"
                rows={3}
                value={sectionFormik.values.layman_explanation}
                onChange={sectionFormik.handleChange}
                className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-amber-500/50 text-slate-900 dark:text-white text-sm"
                placeholder="Explain in simple words what this section means for an ordinary citizen..."
              />
            </div>

            <FormField
              label="Practical Real-World Example"
              name="practical_examples"
              value={sectionFormik.values.practical_examples}
              onChange={sectionFormik.handleChange}
              placeholder="e.g. A shoots B with intention to kill..."
            />

            <div className="pt-4 flex justify-end gap-3">
              <Button type="button" variant="secondary" onClick={() => setSectionModalOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary">
                Save Section
              </Button>
            </div>
          </form>
        </Modal>

        {/* Modal: Bulk JSON / India Code Ingestion */}
        <Modal
          isOpen={ingestModalOpen}
          onClose={() => setIngestModalOpen(false)}
          title="Bulk Statutory JSON / India Code Ingestion"
          size="lg"
        >
          <form onSubmit={handleBulkIngest} className="space-y-4">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Paste a validated LegalGuruji statutory JSON package (or{' '}
              <code>{`{ "format": "INDIA_CODE", "data": { ... } }`}</code>) to idempotently upsert acts, sections,
              crosswalks, and judgments.
            </p>
            <textarea
              rows={10}
              value={ingestJson}
              onChange={(e) => setIngestJson(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-mono text-xs"
              placeholder='{"laws": [{"title": "...", "slug": "...", "year": 2024, "sections": [...]}]}'
            />
            {ingestStatus && (
              <div className="p-3 rounded-xl bg-slate-900 text-amber-300 font-mono text-xs break-all">
                {ingestStatus}
              </div>
            )}
            <div className="flex justify-end gap-3">
              <Button type="button" variant="secondary" onClick={() => setIngestModalOpen(false)}>
                Close
              </Button>
              <Button type="submit" variant="primary">
                Run Upsert Ingestion
              </Button>
            </div>
          </form>
        </Modal>
      </div>
    </DashboardLayout>
  );
};

export default AdminLawsStudio;
