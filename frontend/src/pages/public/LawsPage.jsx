import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { Scale, Landmark, CheckCircle2 } from 'lucide-react';
import { fetchLawsRequest } from '../../store/slices/lawSlice';
import { fetchCategoriesRequest } from '../../store/slices/legalCategorySlice';
import Button from '../../components/common/Button';
import Pagination from '../../components/common/Pagination';
import LawFiltersBar from '../../components/laws/LawFiltersBar';
import LawCard from '../../components/laws/LawCard';

const SIZE = 10;

const LawsPage = () => {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();

  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category_id') || '');
  const [selectedType, setSelectedType] = useState('ALL');
  const [selectedLawType, setSelectedLawType] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [selectedLetter, setSelectedLetter] = useState('');
  const [page, setPage] = useState(0);

  const { laws, total, meta, loading } = useSelector((state) => state.laws);
  const { categories } = useSelector((state) => state.legalCategories);

  useEffect(() => {
    dispatch(fetchCategoriesRequest({ all: true }));
  }, [dispatch]);

  useEffect(() => {
    dispatch(
      fetchLawsRequest({
        search: searchTerm,
        category_id: selectedCategory,
        law_type: selectedLawType,
        status: selectedStatus,
        letter: selectedLetter,
        page,
        size: SIZE,
      })
    );
  }, [dispatch, searchTerm, selectedCategory, selectedLawType, selectedStatus, selectedLetter, page]);

  const safeLaws = Array.isArray(laws) ? laws : [];
  const safeCategories = Array.isArray(categories) ? categories : [];

  const filteredLaws = safeLaws.filter((law) => {
    if (selectedType === 'CONSTITUTION') return law.law_type === 'CONSTITUTION' || law.short_name?.includes('Constitution');
    if (selectedType === 'CRIMINAL') return law.short_name?.includes('IPC') || law.short_name?.includes('CrPC') || law.title?.includes('Penal Code') || law.title?.includes('Criminal Procedure');
    if (selectedType === 'ENVIRONMENT') return law.short_name?.includes('Environment') || law.short_name?.includes('NGT');
    if (selectedType === 'CIVIL') return law.short_name?.includes('CPC') || law.short_name?.includes('Contract') || law.short_name?.includes('NI') || law.short_name?.includes('Property');
    if (selectedType === 'CORPORATE') return law.short_name?.includes('Companies') || law.short_name?.includes('IBC');
    if (selectedType === 'CONSUMER') return law.short_name?.includes('Consumer') || law.short_name?.includes('IT') || law.short_name?.includes('DPDP') || law.short_name?.includes('POSH') || law.short_name?.includes('RTI');
    return true;
  });

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('');
    setSelectedType('ALL');
    setSelectedLawType('');
    setSelectedStatus('');
    setSelectedLetter('');
    setPage(0);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-poppins selection:bg-amber-500 selection:text-slate-950 py-10 sm:py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
        <div className="border-b border-slate-850 pb-8 space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider">
              <Landmark className="w-4 h-4 text-amber-400" />
              <span>Master Statutory Repository &amp; Bare Acts</span>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-mono bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-semibold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> 100% Free Open Access
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white font-serif tracking-tight leading-tight">
            Indian Statutory Acts, Codes &amp; Bare Acts
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            The authoritative statutory laws of India—including the Constitution of India (Parts I–XXII), Indian Penal Code (IPC 1860), Code of Criminal Procedure (CrPC 1973), Environmental Acts, and Civil Codes—decoded into clear plain language.
          </p>
        </div>

        <LawFiltersBar
          selectedType={selectedType}
          setSelectedType={setSelectedType}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          selectedLawType={selectedLawType}
          setSelectedLawType={setSelectedLawType}
          selectedStatus={selectedStatus}
          setSelectedStatus={setSelectedStatus}
          selectedLetter={selectedLetter}
          setSelectedLetter={setSelectedLetter}
          categories={safeCategories}
          resetPage={() => setPage(0)}
          onReset={resetFilters}
        />

        <div>
          {loading ? (
            <div className="py-24 text-center space-y-4">
              <div className="w-12 h-12 rounded-full border-2 border-amber-500 border-t-transparent animate-spin mx-auto" />
              <p className="text-sm text-slate-400 font-medium">Loading statutory database from API...</p>
            </div>
          ) : filteredLaws.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredLaws.map((law) => <LawCard key={law.id} law={law} />)}
            </div>
          ) : (
            <div className="py-20 text-center rounded-3xl bg-slate-900/40 border border-slate-800 space-y-3">
              <Scale className="w-12 h-12 text-slate-600 mx-auto" />
              <h3 className="text-xl font-bold text-white font-serif">No statutory laws match your filter</h3>
              <p className="text-xs text-slate-400">Try selecting a different domain or clearing your search term.</p>
              <Button variant="outline" size="sm" onClick={resetFilters}>Reset Filters</Button>
            </div>
          )}

          <Pagination meta={meta} page={page} size={SIZE} total={total} onPageChange={setPage} />
        </div>
      </div>
    </div>
  );
};

export default LawsPage;
