import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';
import Button from '../common/Button';

const LawyerDirectoryCard = ({ lawyer }) => (
  <Card className="flex flex-col justify-between p-6">
    <div>
      <div className="flex items-start gap-4 mb-4">
        <img
          src={lawyer.user?.avatar_url || 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200'}
          alt={lawyer.user?.full_name}
          className="w-16 h-16 rounded-xl object-cover border border-slate-200 shadow-xs flex-shrink-0"
        />
        <div>
          <h3 className="text-base font-bold text-navy-900 leading-tight">{lawyer.user?.full_name}</h3>
          <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-slate-400" />
            {lawyer.city}, {lawyer.state}
          </p>
          <Badge variant="success" size="xs" className="mt-1.5">{lawyer.state_bar_council}</Badge>
        </div>
      </div>

      <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed mb-4">
        {lawyer.bio || 'Experienced advocate with practice before Indian High Courts and District Benches.'}
      </p>

      <div className="space-y-2 py-3 border-y border-slate-100 text-xs">
        <div className="flex justify-between">
          <span className="text-slate-400">Enrollment No:</span>
          <span className="font-mono font-semibold text-slate-800">{lawyer.bar_council_enrollment_number}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-400">Experience:</span>
          <span className="font-semibold text-navy-900">{lawyer.experience_years} Years</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-400">Languages:</span>
          <span className="text-slate-700">{(lawyer.languages || []).join(', ')}</span>
        </div>
      </div>

      <div className="mt-3">
        <p className="text-[10px] text-slate-400 uppercase font-bold mb-1">Practice Areas:</p>
        <div className="flex flex-wrap gap-1">
          {(lawyer.practice_areas || []).map((area, idx) => (
            <span key={idx} className="px-2 py-0.5 text-[10px] bg-slate-100 text-slate-700 rounded-md font-medium">
              {area}
            </span>
          ))}
        </div>
      </div>
    </div>

    <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
      <div>
        <span className="text-[10px] text-slate-400 block">Consultation Fee</span>
        <span className="text-base font-extrabold text-navy-900">
          ₹{Number(lawyer.consultation_fee).toFixed(0)}
        </span>
      </div>
      <Link to={`/lawyers/${lawyer.id}`}>
        <Button variant="primary" size="sm">
          View Profile <ArrowRight className="w-3.5 h-3.5 ml-1" />
        </Button>
      </Link>
    </div>
  </Card>
);

export default LawyerDirectoryCard;
