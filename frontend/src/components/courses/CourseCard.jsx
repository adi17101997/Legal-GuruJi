import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, ArrowRight } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';
import Button from '../common/Button';

const CourseCard = ({ course }) => (
  <Card className="p-0 overflow-hidden flex flex-col justify-between">
    <div>
      <img
        src={course.thumbnail_url || 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=600'}
        alt={course.title}
        className="w-full h-44 object-cover"
      />
      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <Badge variant="gold" size="xs">{course.difficulty}</Badge>
          <span className="text-xs text-slate-400 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" /> {course.estimated_duration_minutes} Mins
          </span>
        </div>
        <h3 className="text-base font-bold text-navy-900 line-clamp-2 mb-2">{course.title}</h3>
        <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed mb-4">{course.description}</p>
        <div className="text-xs text-slate-400">
          Author: <span className="font-semibold text-slate-700">{course.author?.full_name || 'LegalGuruji Faculty'}</span>
        </div>
      </div>
    </div>

    <div className="p-6 pt-0 border-t border-slate-100 flex items-center justify-between">
      <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">Free Course</span>
      <Link to={`/courses/${course.slug}`}>
        <Button variant="primary" size="sm">
          Enroll & Start <ArrowRight className="w-3.5 h-3.5 ml-1" />
        </Button>
      </Link>
    </div>
  </Card>
);

export default CourseCard;
