import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { GraduationCap, Award, BookOpen, Clock, ArrowRight, CheckCircle2 } from 'lucide-react';
import { fetchMyLearningRequest } from '../../store/slices/courseSlice';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';

const ClientLearningProgress = () => {
  const dispatch = useDispatch();
  const { myLearning, loading } = useSelector((state) => state.courses);

  useEffect(() => {
    dispatch(fetchMyLearningRequest());
  }, [dispatch]);

  return (
    <DashboardLayout title="My Legal Learning Academy Progress">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <p className="text-xs text-slate-500">
            Track your ongoing legal literacy courses, quiz test results, and completion certificates.
          </p>
          <Link to="/courses">
            <Button variant="gold" size="sm" className="font-bold">
              Browse More Courses
            </Button>
          </Link>
        </div>

        {loading ? (
          <LoadingSpinner text="Loading your course progress..." />
        ) : myLearning.length === 0 ? (
          <EmptyState
            icon={GraduationCap}
            title="You have not started any courses yet"
            description="Explore our free Indian legal courses on Criminal Law, Consumer Rights, and Constitutional Doctrines."
            actionLabel="Explore Course Catalog"
            onAction={() => window.location.assign('/courses')}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {myLearning.map((item) => (
              <Card key={item.id} className="p-6 space-y-4 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="gold" size="xs">
                      {item.course?.category?.name || 'Legal Course'}
                    </Badge>
                    {item.is_completed ? (
                      <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" /> Course Completed
                      </span>
                    ) : (
                      <span className="text-xs text-slate-400">In Progress</span>
                    )}
                  </div>

                  <h3 className="text-base font-bold text-navy-900 mb-2">{item.course?.title}</h3>

                  <div className="space-y-1.5 pt-2">
                    <div className="flex justify-between text-xs font-semibold">
                      <span>Completion Rate</span>
                      <span className="text-gold-600">{item.completion_percentage}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gold-500 rounded-full"
                        style={{ width: `${item.completion_percentage}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-400">
                    Last active: {new Date(item.last_accessed_at || item.updated_at).toLocaleDateString('en-IN')}
                  </span>
                  <Link to={`/courses/${item.course?.slug}`}>
                    <Button variant="primary" size="sm" className="text-xs">
                      Continue Learning <ArrowRight className="w-3.5 h-3.5 ml-1" />
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default ClientLearningProgress;
