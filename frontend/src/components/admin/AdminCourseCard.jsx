import React from 'react';
import { Clock, Edit2, Trash2 } from 'lucide-react';
import Badge from '../common/Badge';
import Button from '../common/Button';

const AdminCourseCard = ({ course, onEdit, onDelete }) => (
  <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl overflow-hidden flex flex-col justify-between transition-all hover:border-amber-500/50">
    <div>
      <img
        src={course.thumbnail_url || 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=600'}
        alt={course.title}
        className="w-full h-44 object-cover"
      />
      <div className="p-5 space-y-3">
        <div className="flex items-center justify-between">
          <Badge variant="warning" size="xs">{course.difficulty}</Badge>
          <span className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1 font-mono">
            <Clock className="w-3.5 h-3.5 text-amber-500" /> {course.estimated_duration_minutes} Mins
          </span>
        </div>
        <h3 className="text-base font-bold text-slate-900 dark:text-white line-clamp-2 font-serif">{course.title}</h3>
        <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed">{course.description}</p>
      </div>
    </div>

    <div className="p-5 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
      <span className="text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-emerald-500" /> {course.status || 'PUBLISHED'}
      </span>
      <div className="flex items-center gap-1">
        <Button onClick={() => onEdit(course)} variant="ghost" size="sm" className="text-[11px] px-2.5 py-1 text-slate-700 dark:text-slate-300">
          <Edit2 className="w-3.5 h-3.5 mr-1 text-amber-500" /> Edit
        </Button>
        <Button onClick={() => onDelete(course.id, course.title)} variant="danger" size="sm" className="text-[11px] px-2 py-1">
          <Trash2 className="w-3.5 h-3.5" />
        </Button>
      </div>
    </div>
  </div>
);

export default AdminCourseCard;
