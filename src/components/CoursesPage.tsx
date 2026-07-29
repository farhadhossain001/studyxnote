import React, { useState } from 'react';
import { Course } from '../types';
import { Star, Clock, BookOpen, User, CheckCircle2, Search, Play, ArrowRight } from 'lucide-react';

interface CoursesPageProps {
  courses: Course[];
  onNavigate: (page: string, params?: Record<string, any>) => void;
}

export const CoursesPage: React.FC<CoursesPageProps> = ({ courses, onNavigate }) => {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCourses = courses.filter((c) => {
    const q = searchTerm.toLowerCase();
    return c.title.toLowerCase().includes(q) || c.subject.toLowerCase().includes(q);
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-indigo-900 via-indigo-950 to-slate-900 text-white p-8 sm:p-12 shadow-2xl relative overflow-hidden">
        <div className="max-w-2xl space-y-4 relative z-10">
          <span className="px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold border border-indigo-500/30">
            Interactive Video Courses
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Academic Courses & Masterclasses
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Step-by-step video courses taught by top university educators with integrated downloadable notes and worksheets.
          </p>

          <div className="pt-2 flex items-center max-w-md bg-white/10 backdrop-blur-md rounded-2xl p-1.5 border border-white/10">
            <Search className="w-5 h-5 text-indigo-300 ml-3" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search courses by title or subject..."
              className="w-full px-3 py-2 bg-transparent text-white placeholder-slate-400 text-sm outline-none"
            />
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredCourses.map((course) => (
          <div
            key={course.id}
            onClick={() => setSelectedCourse(course)}
            className="group rounded-3xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-indigo-500 transition-all cursor-pointer flex flex-col justify-between shadow-sm hover:shadow-xl"
          >
            <div className="relative h-48 overflow-hidden">
              <img
                src={course.image}
                alt={course.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-slate-950/30 group-hover:bg-slate-950/10 transition-colors" />
              <div className="absolute top-3 left-3 bg-indigo-600/90 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase">
                {course.level}
              </div>
            </div>

            <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-2">
                  {course.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                  {course.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2 text-xs">
                <div className="flex items-center justify-between text-slate-400">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {course.hoursCount}h
                  </span>
                  <span className="flex items-center gap-1">
                    <BookOpen className="w-3.5 h-3.5" /> {course.lessonsCount} lessons
                  </span>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="flex items-center gap-1 text-amber-500 font-bold">
                    <Star className="w-3.5 h-3.5 fill-amber-500" /> {course.rating}
                  </span>
                  <span className="text-indigo-600 font-bold hover:underline flex items-center gap-1">
                    Enrol Free <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Course Detail Preview Modal */}
      {selectedCourse && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">{selectedCourse.level} Course</span>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">{selectedCourse.title}</h3>
              </div>
              <button onClick={() => setSelectedCourse(null)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {selectedCourse.description}
            </p>

            <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-xs space-y-2">
              <div className="flex justify-between font-semibold text-slate-700 dark:text-slate-200">
                <span>Instructor: {selectedCourse.instructor}</span>
                <span>{selectedCourse.lessonsCount} Video Lectures</span>
              </div>
              <div className="flex justify-between font-semibold text-slate-700 dark:text-slate-200">
                <span>Notes Included: {selectedCourse.notesCount} PDF Sheets</span>
                <span>Rating: ★ {selectedCourse.rating}</span>
              </div>
            </div>

            <button
              onClick={() => {
                setSelectedCourse(null);
                onNavigate('category', { categoryId: 'english-literature' });
              }}
              className="w-full py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>Start Learning Course Notes</span>
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
