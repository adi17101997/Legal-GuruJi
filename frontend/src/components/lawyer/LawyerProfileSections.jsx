import React from 'react';
import { Upload } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';
import Button from '../common/Button';

export const LawyerVerificationCard = ({ status, verificationFile, setVerificationFile, onSubmit }) => (
  <Card className="p-6 bg-navy-900 text-white border-navy-700 space-y-4">
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div>
        <span className="text-[10px] uppercase font-bold text-gold-400">Institutional Credentialing</span>
        <h3 className="text-base font-bold text-white">Bar Council Enrollment Verification</h3>
      </div>
      <Badge variant={status === 'VERIFIED' ? 'success' : status === 'PENDING' ? 'gold' : 'danger'} size="sm">
        Status: {status || 'PENDING'}
      </Badge>
    </div>

    <p className="text-xs text-slate-300">
      Enrolled advocates must upload their State Bar Council identity card or Certificate of Practice to maintain a verified listing in the public advocates directory.
    </p>

    <form onSubmit={onSubmit} className="pt-2 flex flex-col sm:flex-row items-center gap-3">
      <input
        type="file"
        onChange={(e) => setVerificationFile(e.target.files[0])}
        className="text-xs text-slate-400 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:bg-navy-800 file:text-white w-full"
      />
      <Button type="submit" variant="gold" size="sm" disabled={!verificationFile} className="w-full sm:w-auto text-xs font-bold flex-shrink-0">
        <Upload className="w-3.5 h-3.5 mr-1" /> Submit ID for Review
      </Button>
    </form>
  </Card>
);

const LANGUAGE_OPTIONS = ['English', 'Hindi', 'Bengali', 'Marathi', 'Tamil', 'Telugu', 'Kannada', 'Gujarati', 'Punjabi', 'Malayalam', 'Urdu'];

export const LawyerTagsSelector = ({
  categories,
  selectedPracticeAreas,
  onTogglePracticeArea,
  selectedLanguages,
  setSelectedLanguages,
}) => (
  <>
    <div className="pt-2">
      <label className="block text-xs font-semibold text-slate-700 mb-2">
        Select Practice Areas (from 22 Indian Legal Disciplines):
      </label>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-48 overflow-y-auto pr-1">
        {categories.map((cat) => {
          const isChecked = selectedPracticeAreas.includes(cat.name);
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onTogglePracticeArea(cat.name)}
              className={`p-2 rounded-lg border text-left text-xs font-medium transition-all ${
                isChecked ? 'border-navy-900 bg-navy-900 text-white font-bold' : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {cat.name}
            </button>
          );
        })}
      </div>
    </div>

    <div className="pt-2">
      <label className="block text-xs font-semibold text-slate-700 mb-2">Consultation Languages:</label>
      <div className="flex flex-wrap gap-2">
        {LANGUAGE_OPTIONS.map((lang) => {
          const isSelected = selectedLanguages.includes(lang);
          return (
            <button
              key={lang}
              type="button"
              onClick={() =>
                setSelectedLanguages(
                  isSelected ? selectedLanguages.filter((l) => l !== lang) : [...selectedLanguages, lang]
                )
              }
              className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-all ${
                isSelected ? 'border-gold-500 bg-gold-500 text-white font-bold shadow-xs' : 'border-slate-200 bg-slate-50 text-slate-700'
              }`}
            >
              {lang}
            </button>
          );
        })}
      </div>
    </div>
  </>
);
