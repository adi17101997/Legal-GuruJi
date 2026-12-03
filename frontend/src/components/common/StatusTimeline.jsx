import React from 'react';
import { CheckCircle2, Clock, UserCheck, MessageSquare, Briefcase, Check } from 'lucide-react';

const STATUS_STEPS = [
  { key: 'NEW', label: 'Request Submitted', icon: Clock },
  { key: 'UNDER_REVIEW', label: 'Under Review', icon: MessageSquare },
  { key: 'LAWYER_ASSIGNED', label: 'Lawyer Assigned', icon: UserCheck },
  { key: 'IN_PROGRESS', label: 'In Progress / Case', icon: Briefcase },
  { key: 'RESOLVED', label: 'Resolved / Closed', icon: CheckCircle2 },
];

const getStepIndex = (status) => {
  switch (status) {
    case 'NEW':
      return 0;
    case 'UNDER_REVIEW':
      return 1;
    case 'LAWYER_ASSIGNED':
    case 'CONSULTATION_PENDING':
      return 2;
    case 'IN_PROGRESS':
      return 3;
    case 'RESOLVED':
    case 'CLOSED':
      return 4;
    case 'CANCELLED':
      return -1;
    default:
      return 0;
  }
};

const StatusTimeline = ({ currentStatus = 'NEW', className = '' }) => {
  const currentIndex = getStepIndex(currentStatus);
  const isCancelled = currentStatus === 'CANCELLED';

  if (isCancelled) {
    return (
      <div className={`p-4 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 rounded-xl text-rose-800 dark:text-rose-300 text-sm font-medium ${className}`}>
        This legal assistance request was cancelled or closed without resolution.
      </div>
    );
  }

  return (
    <div className={`w-full py-4 ${className}`}>
      <div className="relative flex flex-col md:flex-row justify-between items-start gap-4 md:gap-0">
        {/* Connecting line centered through the 40px (h-10) step circles on desktop */}
        <div className="hidden md:block absolute top-5 left-[10%] right-[10%] h-1 bg-slate-200 dark:bg-slate-700 rounded-full z-0 overflow-hidden">
          <div
            className="h-full bg-emerald-500 transition-all duration-500 rounded-full"
            style={{ width: `${(Math.max(0, currentIndex) / (STATUS_STEPS.length - 1)) * 100}%` }}
          />
        </div>

        {STATUS_STEPS.map((step, idx) => {
          const isCompleted = idx < currentIndex;
          const isCurrent = idx === currentIndex;
          const StepIcon = step.icon;

          return (
            <div key={step.key} className="flex md:flex-col md:flex-1 items-center gap-3 md:gap-2.5 z-10">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm transition-all duration-300 shadow-md ${
                  isCompleted
                    ? 'bg-emerald-500 text-white ring-4 ring-emerald-500/20'
                    : isCurrent
                    ? 'bg-slate-900 text-amber-400 border-2 border-amber-400 ring-4 ring-amber-400/25'
                    : 'bg-white dark:bg-slate-800 text-slate-400 border border-slate-300 dark:border-slate-700'
                }`}
              >
                {isCompleted ? <Check className="w-5 h-5" /> : <StepIcon className="w-4 h-4" />}
              </div>
              <div className="text-left md:text-center">
                <p
                  className={`text-xs font-semibold ${
                    isCompleted || isCurrent ? 'text-navy-900 dark:text-white' : 'text-slate-400'
                  }`}
                >
                  {step.label}
                </p>
                <p
                  className={`text-[10px] mt-0.5 font-medium ${
                    isCompleted
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : isCurrent
                      ? 'text-amber-600 dark:text-amber-400'
                      : 'text-slate-400'
                  }`}
                >
                  {isCurrent ? 'Current Phase' : isCompleted ? 'Completed' : 'Pending'}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StatusTimeline;
