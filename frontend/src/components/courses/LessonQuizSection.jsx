import React from 'react';
import { HelpCircle, Award, Sparkles } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';
import Button from '../common/Button';

const LessonQuizSection = ({ quizzes, quizResult, selectedAnswers, onSelect, onSubmit }) => {
  if (!quizzes || quizzes.length === 0) return null;

  return (
    <div className="space-y-6 pt-6 border-t border-slate-200">
      <div className="flex items-center gap-2">
        <HelpCircle className="w-5 h-5 text-gold-500" />
        <h2 className="text-xl font-bold text-navy-900">Statutory Knowledge Assessment</h2>
      </div>

      {quizzes.map((quiz) => (
        <Card key={quiz.id} className="p-6 sm:p-8 space-y-6">
          <div>
            <h3 className="text-base font-bold text-navy-900">{quiz.title}</h3>
            <p className="text-xs text-slate-500 mt-0.5">{quiz.description}</p>
          </div>

          {quizResult && quizResult.quiz_id === quiz.id && (
            <div
              className={`p-6 rounded-2xl border text-center space-y-2 ${
                quizResult.passed
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-amber-50 border-amber-200 text-amber-900'
              }`}
            >
              <Award className="w-10 h-10 mx-auto text-current" />
              <h4 className="text-base font-bold">
                {quizResult.passed ? 'Congratulations! You Passed!' : 'Assessment Incomplete'}
              </h4>
              <p className="text-2xl font-black font-mono">Your Score: {quizResult.score_percentage}%</p>
              <p className="text-xs">
                Passing requirement: {quizResult.passing_score}% • Earned {quizResult.earned_points} of{' '}
                {quizResult.total_points} Points
              </p>
            </div>
          )}

          <div className="space-y-6">
            {(quiz.questions || []).map((question, qIdx) => {
              const result = quizResult?.results?.find((r) => r.question_id === question.id);
              return (
                <div key={question.id} className="p-5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-3">
                  <p className="text-xs sm:text-sm font-bold text-navy-900">
                    {qIdx + 1}. {question.question_text}
                  </p>
                  <div className="space-y-2">
                    {(question.answers || []).map((ans) => {
                      const isSelected = selectedAnswers[question.id] === ans.id;
                      const isCorrectChoice = result && ans.id === result.correct_answer_id;
                      return (
                        <button
                          key={ans.id}
                          type="button"
                          onClick={() => onSelect(question.id, ans.id)}
                          className={`w-full p-3 rounded-lg border text-left text-xs font-medium transition-all flex items-center justify-between ${
                            isSelected
                              ? 'border-navy-900 bg-navy-900 text-white'
                              : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-100'
                          } ${isCorrectChoice ? 'ring-2 ring-emerald-500' : ''}`}
                        >
                          <span>{ans.answer_text}</span>
                          {isCorrectChoice && <Badge variant="success" size="xs">Correct Answer</Badge>}
                        </button>
                      );
                    })}
                  </div>
                  {result?.explanation && (
                    <div className="p-3 bg-white rounded-lg border border-slate-200 text-[11px] text-slate-600 mt-2">
                      <span className="font-bold text-navy-900 block mb-0.5">Explanation:</span>
                      {result.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="pt-2">
            <Button onClick={() => onSubmit(quiz.id)} variant="primary" size="md" className="w-full sm:w-auto">
              Submit Quiz Answers <Sparkles className="w-4 h-4 ml-1.5" />
            </Button>
          </div>
        </Card>
      ))}
    </div>
  );
};

export default LessonQuizSection;
