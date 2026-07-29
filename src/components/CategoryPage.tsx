import React, { useState } from 'react';
import { 
  FileText, Image as ImageIcon, FileCode, Download, Star, Filter, ArrowRight, BookOpen, 
  ChevronRight, Sparkles, GraduationCap, Users, Layers, Search
} from 'lucide-react';
import { Note, Category, Course } from '../types';

interface CategoryPageProps {
  category: Category;
  notes: Note[];
  courses: Course[];
  initialQuery?: string;
  initialEducationLevel?: string;
  onSelectNote: (noteId: string) => void;
  onNavigate: (page: string, params?: Record<string, any>) => void;
}

export const CategoryPage: React.FC<CategoryPageProps> = ({
  category,
  notes,
  courses,
  initialQuery = '',
  initialEducationLevel,
  onSelectNote,
  onNavigate,
}) => {
  const [activeTab, setActiveTab] = useState<string>('All Notes');
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [sortBy, setSortBy] = useState<'latest' | 'popular' | 'rating'>('latest');

  // Filter notes by category, tab type, subject, search query, education level
  let filteredNotes = notes.filter((n) => {
    // Filter by current category
    if (n.category !== category.name) return false;

    // If specific search query provided
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchesQuery =
        n.title.toLowerCase().includes(q) ||
        n.subject.toLowerCase().includes(q) ||
        n.tags.some((t) => t.toLowerCase().includes(q));
      if (!matchesQuery) return false;
    }

    // Filter by subject if selected
    if (selectedSubject && selectedSubject !== 'All') {
      if (!n.subject.toLowerCase().includes(selectedSubject.toLowerCase()) && 
          !n.subSubject?.toLowerCase().includes(selectedSubject.toLowerCase())) {
        return false;
      }
    }

    // Filter by education level if provided
    if (initialEducationLevel) {
      if (n.educationLevel !== initialEducationLevel) return false;
    }

    // Tab filter
    if (activeTab === 'Summaries') return n.type === 'Summary';
    if (activeTab === 'Guides') return n.type === 'Guide';
    if (activeTab === 'Previous Year Questions') return n.type === 'Previous Year Question';
    if (activeTab === 'Important Questions') return n.type === 'Important Question';

    return true;
  });

  // Sort
  filteredNotes.sort((a, b) => {
    if (sortBy === 'popular') return b.downloads - a.downloads;
    if (sortBy === 'rating') return b.rating - a.rating;
    return b.latest ? 1 : -1;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* 1. BREADCRUMBS */}
      <nav className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
        <button onClick={() => onNavigate('home')} className="hover:text-indigo-600 dark:hover:text-indigo-400">
          Home
        </button>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="capitalize">{category.educationLevel}</span>
        <ChevronRight className="w-3.5 h-3.5" />
        <span>English</span>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-900 dark:text-white font-bold">{category.name}</span>
      </nav>

      {/* 2. CATEGORY HEADER BANNER */}
      <div className="relative rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-8 sm:p-10 shadow-sm overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-8 space-y-4">
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
              {category.name}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
              {category.description}
            </p>

            {/* Badges */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-xs font-bold">
                <FileText className="w-4 h-4" />
                <span>{category.notesCount} Notes</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-50 dark:bg-purple-950 text-purple-700 dark:text-purple-300 text-xs font-bold">
                <Layers className="w-4 h-4" />
                <span>{category.subjectsCount} Subjects</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
                <Users className="w-4 h-4" />
                <span>{(category.studentsCount / 1000).toFixed(0)}K Students</span>
              </div>
            </div>
          </div>

          {/* Right Header Artwork Illustration */}
          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <div className="relative w-48 h-40 rounded-2xl bg-gradient-to-tr from-amber-50 to-indigo-50 dark:from-slate-800 dark:to-indigo-950/60 p-4 border border-slate-200/80 dark:border-slate-800 flex flex-col items-center justify-center text-center shadow-inner">
              {/* Quill & Books Graphic */}
              <div className="w-16 h-16 rounded-2xl bg-white dark:bg-slate-800 shadow-md flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-2">
                <BookOpen className="w-8 h-8 stroke-[1.5]" />
              </div>
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Curated Library</span>
              <span className="text-[10px] text-slate-400">StudyXNote Special Edition</span>
            </div>
          </div>

        </div>
      </div>

      {/* 3. TABS & SORT BAR */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        
        {/* Sub-category Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 scrollbar-none">
          {['All Notes', 'Summaries', 'Guides', 'Previous Year Questions', 'Important Questions'].map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Sort By Dropdown */}
        <div className="flex items-center gap-3 shrink-0">
          <span className="text-xs font-medium text-slate-400">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 text-xs font-bold outline-none cursor-pointer"
          >
            <option value="latest">Latest Uploads</option>
            <option value="popular">Most Popular</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>

      </div>

      {/* 4. MAIN LAYOUT GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: NOTES LIST */}
        <div className="lg:col-span-8 space-y-4">
          {filteredNotes.length > 0 ? (
            filteredNotes.map((note) => {
              const formatIcon =
                note.format === 'pdf' ? (
                  <FileText className="w-5 h-5 text-rose-500" />
                ) : note.format === 'image' ? (
                  <ImageIcon className="w-5 h-5 text-emerald-500" />
                ) : (
                  <FileCode className="w-5 h-5 text-indigo-500" />
                );

              return (
                <div
                  key={note.id}
                  onClick={() => onSelectNote(note.id)}
                  className="group p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-indigo-500 dark:hover:border-indigo-500 shadow-2xs hover:shadow-lg transition-all cursor-pointer flex items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0 mt-0.5">
                      {formatIcon}
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                        {note.title}
                      </h3>

                      {/* Tags & Meta */}
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        {note.tags.slice(0, 3).map((tag, i) => (
                          <span
                            key={i}
                            className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-medium text-[11px]"
                          >
                            {tag}
                          </span>
                        ))}
                        <span className="text-slate-400 font-medium text-[11px] ml-1">
                          • {note.size}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Date & Download Action */}
                  <div className="flex items-center gap-4 shrink-0">
                    <span className="hidden sm:inline text-xs text-slate-400 font-medium">
                      {note.uploadDate}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectNote(note.id);
                      }}
                      className="p-2.5 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950 rounded-xl transition-colors"
                      title="Download Note"
                    >
                      <Download className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="py-16 text-center bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-3">
              <FileText className="w-10 h-10 text-slate-300 dark:text-slate-700 mx-auto" />
              <h3 className="text-base font-bold text-slate-900 dark:text-white">No notes found</h3>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                Try resetting your subject filters or search terms.
              </p>
            </div>
          )}
        </div>

        {/* RIGHT SIDEBAR */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Subjects Filter Box */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white tracking-wider uppercase">
              Subjects in English
            </h3>

            <div className="space-y-1.5">
              {['All', ...category.subjects].map((subj) => {
                const isSelected = selectedSubject === subj || (subj === 'All' && !selectedSubject);
                return (
                  <button
                    key={subj}
                    onClick={() => setSelectedSubject(subj === 'All' ? null : subj)}
                    className={`w-full text-left px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                      isSelected
                        ? 'bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 font-bold'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {subj}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Popular Courses Box */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white tracking-wider uppercase">
              Popular Courses
            </h3>

            <div className="space-y-3">
              {category.courses.map((course, i) => (
                <div
                  key={i}
                  className="p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-800 transition-all flex items-center justify-between"
                >
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                      {course.title}
                    </h4>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      {course.notesCount} Notes
                    </p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </div>
              ))}
            </div>

            <button
              onClick={() => onNavigate('courses')}
              className="w-full py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-500/20 transition-all flex items-center justify-center gap-1.5"
            >
              <span>View All Courses</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
