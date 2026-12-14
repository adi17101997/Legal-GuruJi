import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, PlayCircle, Clock, HelpCircle } from 'lucide-react';
import Card from '../common/Card';

const CourseModuleCard = ({ mod, modIdx, courseSlug, completedLessons }) => (
  <Card className="p-6 space-y-4">
    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
      <div>
        <span className="text-[10px] uppercase tracking-wider text-gold-600 font-bold">Module {modIdx + 1}</span>
        <h3 className="text-base font-bold text-navy-900">{mod.title}</h3>
      </div>
      <span className="text-xs text-slate-400">{mod.lessons?.length || 0} Lessons</span>
    </div>

    {mod.description && <p className="text-xs text-slate-600">{mod.description}</p>}

    <div className="space-y-2 pt-2">
      {(mod.lessons || []).map((lesson) => {
        const isDone = completedLessons.includes(lesson.id);
        return (
          <Link
            key={lesson.id}
            to={`/courses/${courseSlug}/lessons/${lesson.slug}`}
            className="p-3 rounded-xl border border-slate-200/80 bg-slate-50/60 hover:bg-white hover:border-slate-300 transition-all flex items-center justify-between group"
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold ${
                  isDone ? 'bg-emerald-100 text-emerald-700' : 'bg-navy-100 text-navy-900'
                }`}
              >
                {isDone ? <CheckCircle className="w-4 h-4" /> : <PlayCircle className="w-4 h-4" />}
              </div>
              <span className="text-xs font-semibold text-slate-800 group-hover:text-navy-900">{lesson.title}</span>
            </div>
            <span className="text-[11px] text-slate-400 flex items-center gap-1">
              <Clock className="w-3 h-3" /> {lesson.read_time_minutes} mins
            </span>
          </Link>
        );
      })}

      {(mod.quizzes || []).map((quiz) => (
        <div key={quiz.id} className="p-3 rounded-xl border border-amber-200 bg-amber-50/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-gold-500 text-white flex items-center justify-center">
              <HelpCircle className="w-4 h-4" />
            </div>
            <div>
              <span className="text-xs font-bold text-navy-900">{quiz.title}</span>
              <span className="block text-[10px] text-amber-900">
                Passing score: {quiz.passing_score}% • {quiz.questions?.length || 0} Questions
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  </Card>
);

export default CourseModuleCard;
