import React, { useState } from 'react';
import heroStudentImg from '../assets/images/light.jpeg';
import heroStudentDarkImg from '../assets/images/dark.jpeg';
import { 
  Search, ArrowRight, Download, Star, Sparkles, BookOpen, Calculator, FlaskConical, Atom, 
  GraduationCap, Backpack, Building2, Target, CheckCircle, Users, Award, ShieldCheck, 
  HelpCircle, ChevronDown, ChevronUp, Mail, FileText, Image as ImageIcon, FileCode, PlayCircle
} from 'lucide-react';
import { Note, Course, Category } from '../types';
import { EDUCATION_LEVELS, CATEGORIES, MOCK_TESTIMONIALS, MOCK_FAQS } from '../data/mockData';

interface HomePageProps {
  notes: Note[];
  courses: Course[];
  onNavigate: (page: string, params?: Record<string, any>) => void;
  onSelectNote: (noteId: string) => void;
  onToggleSaveNote: (note: Note) => void;
  savedNoteIds: string[];
  darkMode?: boolean;
}

export const HomePage: React.FC<HomePageProps> = ({
  notes,
  courses,
  onNavigate,
  onSelectNote,
  onToggleSaveNote,
  savedNoteIds,
  darkMode = false,
}) => {
  const [heroSearch, setHeroSearch] = useState('');
  const [openFaq, setOpenFaq] = useState<string | null>('f1');
  const [emailInput, setEmailInput] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const popularNotes = notes.filter((n) => n.popular).slice(0, 4);
  const latestNotes = notes.filter((n) => n.latest).slice(0, 5);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 4000);
      setEmailInput('');
    }
  };

  return (
    <div className="space-y-20 pb-16">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-8 pb-12 lg:pt-16 lg:pb-20 overflow-hidden">
        {/* Subtle background blur gradients */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-gradient-to-tr from-indigo-500/10 via-purple-500/10 to-pink-500/10 blur-3xl rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column Content */}
            <div className="lg:col-span-6 space-y-6 text-left relative z-20">
              
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-indigo-100 dark:border-indigo-900 text-slate-700 dark:text-slate-300 text-xs font-bold tracking-wide shadow-sm">
                <Star className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 fill-indigo-600 dark:fill-indigo-400" />
                <span>The Ultimate Study Companion</span>
              </div>

              {/* Title */}
              <h1 className="text-5xl sm:text-6xl lg:text-[4.5rem] font-black text-slate-900 dark:text-white tracking-tight leading-[1.1] font-display">
                Smart Notes. <br />
                Better Study. <br />
                <span className="text-indigo-600 dark:text-indigo-400">
                  Brighter Future.
                </span>
              </h1>

              {/* Description */}
              <p className="text-base sm:text-lg lg:text-xl text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
                High-quality notes for School, College & University students. Curated. Simplified. Reliable.
              </p>

              {/* Search Bar Input */}
              <div className="relative max-w-xl pt-2">
                <div className="flex items-center bg-white/80 dark:bg-slate-900/80 backdrop-blur-md rounded-full p-2 shadow-xl shadow-indigo-500/5 border border-slate-200/80 dark:border-slate-800 transition-all focus-within:ring-2 focus-within:ring-indigo-500/20">
                  <Search className="w-5 h-5 text-slate-400 ml-4 shrink-0" />
                  <input
                    type="text"
                    value={heroSearch}
                    onChange={(e) => setHeroSearch(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && heroSearch) {
                        onNavigate('category', { query: heroSearch });
                      }
                    }}
                    placeholder="Search notes, subjects, topics..."
                    className="w-full px-4 py-2.5 bg-transparent text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:outline-none"
                  />
                  <button
                    onClick={() => {
                      if (heroSearch) onNavigate('category', { query: heroSearch });
                      else onNavigate('category', { categoryId: 'english-literature' });
                    }}
                    className="p-3.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full font-medium shadow-md transition-all shrink-0 hover:scale-105 active:scale-95"
                  >
                    <Search className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Action CTA Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <button
                  onClick={() => onNavigate('category', { categoryId: 'english-literature' })}
                  className="px-8 py-4 rounded-full font-bold text-sm text-white bg-indigo-600 hover:bg-indigo-700 shadow-xl shadow-indigo-500/25 transition-all transform hover:-translate-y-0.5"
                >
                  Explore Notes
                </button>
                <button
                  onClick={() => onNavigate('subjects')}
                  className="px-8 py-4 rounded-full font-bold text-sm text-indigo-700 dark:text-indigo-300 bg-white/50 dark:bg-slate-800/50 backdrop-blur-md hover:bg-white/80 dark:hover:bg-slate-800/80 border border-indigo-200 dark:border-indigo-800 transition-all flex items-center gap-2 transform hover:-translate-y-0.5"
                >
                  <span>Browse Subjects</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Social Proof */}
              <div className="pt-6 flex items-center gap-4 max-w-lg">
                <div className="flex -space-x-2.5 overflow-hidden">
                  {[
                    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80',
                    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80',
                    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80',
                    'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=100&q=80',
                  ].map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt="Student Avatar"
                      className="inline-block h-10 w-10 rounded-full ring-2 ring-white dark:ring-slate-900 object-cover"
                    />
                  ))}
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                    Trusted by 15K+ Students
                  </p>
                  <div className="flex items-center gap-1 text-[11px] sm:text-xs font-semibold text-amber-500 mt-0.5">
                    <span className="text-amber-400">★★★★★</span>
                    <span className="text-slate-500 dark:text-slate-400">4.8 (2.5K Reviews)</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Graphic / Interactive Floating Metric Cluster */}
            <div className="lg:col-span-6 relative flex justify-center items-center mt-12 lg:mt-0 min-h-[400px] sm:min-h-[500px] lg:min-h-[600px] w-full">
              
              {/* Responsive Hero Image with seamless mask fading */}
              <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none select-none flex items-center justify-center">
                {/* Image Container */}
                <div 
                  className="w-full aspect-square max-w-[600px] relative rounded-3xl overflow-hidden shadow-2xl shadow-indigo-500/10 dark:shadow-indigo-500/5"
                >
                  {/* Light Mode Hero Image */}
                  <img
                    src={heroStudentImg}
                    alt="Student studying with StudyXNote (Light Mode)"
                    referrerPolicy="no-referrer"
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
                      darkMode ? 'opacity-0 z-0' : 'opacity-100 z-10'
                    }`}
                  />
                  
                  {/* Dark Mode Hero Image */}
                  <img
                    src={heroStudentDarkImg}
                    alt="Student studying with StudyXNote (Dark Mode)"
                    referrerPolicy="no-referrer"
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
                      darkMode ? 'opacity-100 z-10' : 'opacity-0 z-0'
                    }`}
                  />
                </div>
              </div>

              {/* Floating Metric Badges positioned absolutely relative to the right column container */}
              <div className="relative w-full h-full min-h-[400px] sm:min-h-[500px] lg:min-h-[600px] z-20 pointer-events-none">
                {/* Floating Metric Badge 1 Top Left */}
                <div className="absolute top-[10%] left-[5%] z-20 animate-float pointer-events-auto">
                  <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl px-4 py-3 rounded-2xl shadow-xl border border-white/50 dark:border-slate-700/50 flex items-center gap-3 hover:scale-105 transition-transform cursor-default">
                    <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-black text-slate-900 dark:text-white">10K+</p>
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Premium Notes</p>
                    </div>
                  </div>
                </div>

                {/* Floating Metric Badge 2 Top Right */}
                <div className="absolute top-[30%] right-[0%] z-20 animate-float pointer-events-auto" style={{ animationDelay: '1s' }}>
                  <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl px-4 py-3 rounded-2xl shadow-xl border border-white/50 dark:border-slate-700/50 flex items-center gap-3 hover:scale-105 transition-transform cursor-default">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                      <Users className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-black text-slate-900 dark:text-white">15K+</p>
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Happy Students</p>
                    </div>
                  </div>
                </div>

                {/* Floating Metric Badge 3 Bottom Left */}
                <div className="absolute bottom-[25%] left-[0%] z-20 animate-float pointer-events-auto" style={{ animationDelay: '2s' }}>
                  <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl px-4 py-3 rounded-2xl shadow-xl border border-white/50 dark:border-slate-700/50 flex items-center gap-3 hover:scale-105 transition-transform cursor-default">
                    <div className="w-10 h-10 rounded-xl bg-violet-50 dark:bg-violet-950 text-violet-600 dark:text-violet-400 flex items-center justify-center shrink-0">
                      <Award className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-black text-slate-900 dark:text-white">500+</p>
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Subjects Covered</p>
                    </div>
                  </div>
                </div>

                {/* Floating Metric Badge 4 Bottom Right */}
                <div className="absolute bottom-[10%] right-[10%] z-20 animate-float pointer-events-auto" style={{ animationDelay: '0.5s' }}>
                  <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl px-4 py-3 rounded-2xl shadow-xl border border-white/50 dark:border-slate-700/50 flex items-center gap-3 hover:scale-105 transition-transform cursor-default">
                    <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                      <Star className="w-5 h-5 fill-amber-500" />
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-black text-slate-900 dark:text-white">98%</p>
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Positive Reviews</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>


      {/* 2. BROWSE BY EDUCATION LEVEL */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-2 mb-10">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Browse By Education Level
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Find the perfect notes for your academic journey
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {EDUCATION_LEVELS.map((lvl) => {
            const Icon =
              lvl.id === 'school' ? Backpack :
              lvl.id === 'college' ? GraduationCap :
              lvl.id === 'university' ? Building2 : Target;

            return (
              <div
                key={lvl.id}
                onClick={() => onNavigate('category', { educationLevel: lvl.id })}
                className="group p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-indigo-500 dark:hover:border-indigo-500 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col items-center text-center space-y-4"
              >
                <div className="w-14 h-14 rounded-2xl bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Icon className="w-7 h-7 stroke-[1.75]" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {lvl.name}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 whitespace-pre-line mt-1">
                    {lvl.subtitle}
                  </p>
                </div>
                <div className="pt-2 text-xs font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  <span>Explore</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            );
          })}
        </div>
      </section>


      {/* 3. POPULAR NOTES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              Popular Notes
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              Explore top-rated notes loved by students
            </p>
          </div>
          <button
            onClick={() => onNavigate('category', { categoryId: 'english-literature' })}
            className="text-xs sm:text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {popularNotes.map((note) => {
            const formatBadgeColor =
              note.format === 'pdf' ? 'bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400' :
              note.format === 'image' ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400' :
              'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400';

            return (
              <div
                key={note.id}
                onClick={() => onSelectNote(note.id)}
                className="group p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-indigo-500/80 dark:hover:border-indigo-500 shadow-sm hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider ${formatBadgeColor}`}>
                      {note.format}
                    </span>
                    <span className="text-[11px] font-bold text-slate-400">
                      {note.size}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-2">
                      {note.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      {note.subject}
                    </p>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-1 text-xs font-bold text-amber-500">
                    <Star className="w-3.5 h-3.5 fill-amber-500" />
                    <span>{note.rating}</span>
                    <span className="text-[10px] text-slate-400 font-medium">({note.reviewCount})</span>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectNote(note.id);
                    }}
                    className="p-2 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950 rounded-xl transition-colors"
                    title="Download Note"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>


      {/* 4. LATEST NOTES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              Latest Notes
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              Stay updated with our newest notes
            </p>
          </div>
          <button
            onClick={() => onNavigate('category', { categoryId: 'english-literature' })}
            className="text-xs sm:text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {latestNotes.map((note) => (
            <div
              key={note.id}
              onClick={() => onSelectNote(note.id)}
              className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-indigo-500 dark:hover:border-indigo-500 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-600 flex items-center justify-center shrink-0">
                    <FileText className="w-3.5 h-3.5" />
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-2">
                    {note.title}
                  </h4>
                </div>
                <p className="text-[11px] text-slate-400 line-clamp-1">
                  {note.subject}
                </p>
              </div>

              <div className="pt-3 mt-2 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between text-[10px] text-slate-400">
                <span>{note.uploadDate}</span>
                <Download className="w-3.5 h-3.5 hover:text-indigo-600" />
              </div>
            </div>
          ))}
        </div>
      </section>


      {/* 5. WHY CHOOSE STUDYXNOTE & STATS BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-2 mb-10">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Why Choose StudyXNote?
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Everything you need to study smarter and achieve more
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-12">
          {[
            { icon: Sparkles, title: 'High Quality Content', desc: 'Well-researched & accurate notes by experts' },
            { icon: BookOpen, title: 'Exam Focused', desc: 'Syllabus & exam oriented content' },
            { icon: ShieldCheck, title: 'Easy to Understand', desc: 'Simple language with clear explanations' },
            { icon: Backpack, title: 'Accessible Anywhere', desc: 'Study anytime, anywhere on any device' },
            { icon: Award, title: 'Free & Premium', desc: 'Free notes with premium resources' },
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={i}
                className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-center space-y-3"
              >
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 mx-auto flex items-center justify-center">
                  <Icon className="w-6 h-6 stroke-[1.75]" />
                </div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">{item.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Purple Stat Banner Bar */}
        <div className="rounded-3xl bg-gradient-to-r from-indigo-600 via-purple-600 to-violet-600 text-white p-8 sm:p-10 shadow-xl shadow-indigo-500/15">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 text-center divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            {[
              { label: 'Students', value: '15K+' },
              { label: 'Notes', value: '10K+' },
              { label: 'Subjects', value: '500+' },
              { label: 'Universities', value: '50+' },
              { label: 'Satisfaction Rate', value: '98%' },
            ].map((stat, i) => (
              <div key={i} className="pt-4 sm:pt-0">
                <p className="text-3xl sm:text-4xl font-black">{stat.value}</p>
                <p className="text-xs font-semibold text-indigo-100 uppercase tracking-wider mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* 6. FEATURED COURSES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              Featured Courses
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              Handpicked courses to boost your academic journey
            </p>
          </div>
          <button
            onClick={() => onNavigate('courses')}
            className="text-xs sm:text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
          >
            <span>View All Courses</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course) => (
            <div
              key={course.id}
              onClick={() => onNavigate('courses')}
              className="group rounded-3xl overflow-hidden bg-slate-900 border border-slate-800 hover:border-indigo-500 transition-all cursor-pointer flex flex-col justify-between shadow-lg"
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                <span className="absolute top-3 left-3 bg-indigo-600/90 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                  {course.level}
                </span>
              </div>

              <div className="p-5 space-y-3 bg-slate-900 text-white flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold line-clamp-2 group-hover:text-indigo-400 transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    {course.lessonsCount} Lessons • {course.hoursCount} Hours
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1 text-amber-400 font-bold">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <span>{course.rating}</span>
                    <span className="text-slate-500">({course.reviewsCount})</span>
                  </div>
                  <span className="text-indigo-400 font-semibold">{course.notesCount} Notes</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>


      {/* 7. WHAT STUDENTS SAY (TESTIMONIALS) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-2 mb-10">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            What Students Say
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Real reviews from real students
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {MOCK_TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <span className="text-4xl font-serif text-indigo-500 leading-none">“</span>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed italic">
                  {t.quote}
                </p>
              </div>

              <div className="flex items-center gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                <img
                  src={t.avatar}
                  alt={t.author}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">{t.author}</h4>
                  <p className="text-xs text-slate-400">{t.institution}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>


      {/* 8. FAQ ACCORDION & NEWSLETTER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* FAQ Left Column */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                Frequently Asked Questions
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                Got questions? We've got answers.
              </p>
            </div>

            <div className="space-y-3">
              {MOCK_FAQS.map((faq) => {
                const isOpen = openFaq === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 overflow-hidden"
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                      className="w-full px-5 py-4 text-left font-bold text-sm text-slate-900 dark:text-white flex items-center justify-between gap-4"
                    >
                      <span>{faq.question}</span>
                      {isOpen ? <ChevronUp className="w-4 h-4 text-indigo-500" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800/60 pt-3 leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Newsletter Right Column Card */}
          <div className="lg:col-span-5">
            <div className="p-8 rounded-3xl bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-slate-900 dark:via-indigo-950/50 dark:to-slate-900 border border-indigo-100 dark:border-indigo-900/40 shadow-xl space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  Join 15,000+ Students
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                  Get the latest notes, exam prep tips & study updates sent directly to your inbox.
                </p>
              </div>

              {subscribed ? (
                <div className="p-4 rounded-2xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 text-xs font-bold text-center">
                  ✓ Thank you for subscribing to StudyXNote updates!
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="space-y-3">
                  <input
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm outline-none focus:border-indigo-500"
                  />
                  <button
                    type="submit"
                    className="w-full py-3 rounded-2xl font-bold text-sm text-white bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-500/20 transition-all"
                  >
                    Subscribe Now
                  </button>
                  <p className="text-[11px] text-slate-400 text-center">
                    No spam. Unsubscribe anytime.
                  </p>
                </form>
              )}
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};
