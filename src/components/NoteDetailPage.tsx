import React, { useState } from 'react';
import { 
  FileText, Image as ImageIcon, FileCode, Download, Bookmark, Share2, ThumbsUp, ThumbsDown, 
  ChevronRight, ArrowUp, Star, Eye, Calendar, Clock, BookOpen, Check, ZoomIn, ZoomOut, RotateCw, 
  Maximize2, ChevronLeft, Search, Printer, Copy, Send, Sparkles, UserCheck
} from 'lucide-react';
import { Note, UserComment } from '../types';

interface NoteDetailPageProps {
  note: Note;
  relatedNotes: Note[];
  onSelectNote: (noteId: string) => void;
  onNavigate: (page: string, params?: Record<string, any>) => void;
  isSaved: boolean;
  onToggleSave: () => void;
}

export const NoteDetailPage: React.FC<NoteDetailPageProps> = ({
  note,
  relatedNotes,
  onSelectNote,
  onNavigate,
  isSaved,
  onToggleSave,
}) => {
  // Format state: Default to note's native format or user selected tab
  const [activeFormat, setActiveFormat] = useState<'text' | 'image' | 'pdf'>(note.format);

  // Download menu state
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);
  const [downloadToast, setDownloadToast] = useState<string | null>(null);

  // Image viewer state
  const [imageIndex, setImageIndex] = useState(0);
  const [zoomLevel, setZoomLevel] = useState(100);

  // PDF viewer state
  const [pdfCurrentPage, setPdfCurrentPage] = useState(1);

  // Feedback state
  const [helpfulVote, setHelpfulVote] = useState<'up' | 'down' | null>(null);
  const [helpfulCount, setHelpfulCount] = useState(124);

  // Comments state
  const [comments, setComments] = useState<UserComment[]>([
    {
      id: 'c1',
      userName: 'Sabbir Hossain',
      userRole: 'University Student',
      date: 'May 14, 2024',
      text: 'This guide was crucial for my English midterm exam! The summary table makes memorizing tense rules super simple.',
      likes: 18,
    },
    {
      id: 'c2',
      userName: 'Anika Tabassum',
      userRole: 'HSC Candidate',
      date: 'May 15, 2024',
      text: 'Clear explanations and examples. Downloading the PDF version for offline revision!',
      likes: 12,
    },
  ]);
  const [newCommentText, setNewCommentText] = useState('');

  const triggerDownload = (formatType: string) => {
    setDownloadModalOpen(false);
    setDownloadToast(`Preparing ${note.title} (${formatType.toUpperCase()}) download...`);
    setTimeout(() => {
      setDownloadToast(`✓ Download started: ${note.title}.${formatType.toLowerCase()}`);
      setTimeout(() => setDownloadToast(null), 3000);
    }, 1000);
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;

    const newComment: UserComment = {
      id: `c-${Date.now()}`,
      userName: 'You (Student)',
      userRole: 'Active Learner',
      date: 'Just now',
      text: newCommentText.trim(),
      likes: 0,
    };

    setComments([newComment, ...comments]);
    setNewCommentText('');
  };

  const imagesList = note.imageUrls && note.imageUrls.length > 0 
    ? note.imageUrls 
    : ['https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1200&q=80'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Download Toast Notification */}
      {downloadToast && (
        <div className="fixed bottom-6 right-6 z-50 px-5 py-3 rounded-2xl bg-slate-900 text-white text-sm font-bold shadow-2xl border border-slate-700 animate-in fade-in slide-in-from-bottom-5">
          {downloadToast}
        </div>
      )}

      {/* 1. BREADCRUMBS */}
      <nav className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
        <button onClick={() => onNavigate('home')} className="hover:text-indigo-600 dark:hover:text-indigo-400">
          Home
        </button>
        <ChevronRight className="w-3.5 h-3.5" />
        <button onClick={() => onNavigate('category', { categoryId: 'english-literature' })} className="hover:text-indigo-600 dark:hover:text-indigo-400">
          Notes
        </button>
        <ChevronRight className="w-3.5 h-3.5" />
        <span>{note.category}</span>
        <ChevronRight className="w-3.5 h-3.5" />
        <span>{note.subject}</span>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-900 dark:text-white font-bold">{note.title}</span>
      </nav>

      {/* 2. NOTE DETAIL HEADER BANNER */}
      <div className="relative rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-8 sm:p-10 shadow-sm overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-8 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                <FileCode className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                  {note.title}
                </h1>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                  {note.subtitle}
                </p>
              </div>
            </div>

            {/* Meta Tags */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-500 dark:text-slate-400 pt-2">
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                <BookOpen className="w-3.5 h-3.5 text-indigo-500" />
                {note.subject}
              </span>
              {note.readTime && (
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> {note.readTime}
                </span>
              )}
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" /> {note.uploadDate}
              </span>
              <span className="flex items-center gap-1">
                <Eye className="w-3.5 h-3.5" /> {(note.views / 1000).toFixed(1)}K Views
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-4">
              {/* Download Dropdown Toggle */}
              <div className="relative">
                <button
                  onClick={() => setDownloadModalOpen(!downloadModalOpen)}
                  className="px-6 py-3 rounded-2xl font-bold text-sm text-white bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-500/20 transition-all flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Download</span>
                  <span className="text-xs">∨</span>
                </button>

                {downloadModalOpen && (
                  <div className="absolute left-0 mt-2 w-48 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 py-2 z-30 animate-in fade-in duration-150">
                    <button
                      onClick={() => triggerDownload('pdf')}
                      className="w-full text-left px-4 py-2 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 flex items-center justify-between"
                    >
                      <span>Download PDF</span>
                      <span className="text-[10px] text-slate-400">PDF</span>
                    </button>
                    <button
                      onClick={() => triggerDownload('image')}
                      className="w-full text-left px-4 py-2 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 flex items-center justify-between"
                    >
                      <span>Download Images</span>
                      <span className="text-[10px] text-slate-400">ZIP</span>
                    </button>
                    <button
                      onClick={() => triggerDownload('text')}
                      className="w-full text-left px-4 py-2 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 flex items-center justify-between"
                    >
                      <span>Copy Text Note</span>
                      <span className="text-[10px] text-slate-400">TXT</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Add To Library */}
              <button
                onClick={onToggleSave}
                className={`px-5 py-3 rounded-2xl font-bold text-sm transition-all flex items-center gap-2 ${
                  isSaved
                    ? 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-emerald-600' : ''}`} />
                <span>{isSaved ? 'In Library' : 'Add to Library'}</span>
              </button>
            </div>
          </div>

          {/* Right Header Illustration */}
          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <div className="relative w-48 h-44 rounded-2xl bg-gradient-to-tr from-indigo-50 to-purple-50 dark:from-slate-800 dark:to-indigo-950/60 p-4 border border-slate-200/80 dark:border-slate-800 flex flex-col items-center justify-center text-center shadow-inner">
              <div className="w-16 h-16 rounded-2xl bg-white dark:bg-slate-800 shadow-md flex items-center justify-center text-purple-600 dark:text-purple-400 mb-2">
                <BookOpen className="w-8 h-8 stroke-[1.5]" />
              </div>
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200">StudyX Note Master</span>
              <span className="text-[10px] text-slate-400">Verified Educator Content</span>
            </div>
          </div>

        </div>
      </div>

      {/* 3. NOTE FORMAT SWITCHER TABS (TEXT VIEW | IMAGE VIEW | PDF VIEW) */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
        <button
          onClick={() => setActiveFormat('text')}
          className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 transition-all ${
            activeFormat === 'text'
              ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <FileCode className="w-4 h-4" />
          <span>Text View</span>
        </button>

        <button
          onClick={() => setActiveFormat('image')}
          className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 transition-all ${
            activeFormat === 'image'
              ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <ImageIcon className="w-4 h-4" />
          <span>Image View</span>
        </button>

        <button
          onClick={() => setActiveFormat('pdf')}
          className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 transition-all ${
            activeFormat === 'pdf'
              ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>PDF View</span>
        </button>
      </div>

      {/* 4. MAIN DETAIL CONTENT GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: MAIN DOCUMENT READER */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* FORMAT 1: TEXT VIEW */}
          {activeFormat === 'text' && (
            <div className="relative rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-8 sm:p-12 shadow-sm space-y-8 overflow-hidden">
              
              {/* Subtle Watermark */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-[0.03] dark:opacity-[0.05] rotate-[-25deg] overflow-hidden">
                <span className="text-4xl sm:text-6xl md:text-7xl font-black text-slate-900 dark:text-white uppercase tracking-widest whitespace-nowrap">
                  StudyXNotes
                </span>
              </div>

              {/* Title inside document */}
              <div className="border-b border-slate-100 dark:border-slate-800 pb-6">
                <h2 className="text-3xl font-black text-slate-900 dark:text-white">
                  {note.title}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                  {note.summary}
                </p>
              </div>

              {/* Document Sections */}
              {note.textContent?.sections.map((section) => (
                <div key={section.id} id={section.id} className="space-y-4 scroll-mt-24">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white border-l-4 border-indigo-600 pl-3">
                    {section.title}
                  </h3>
                  
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {section.content}
                  </p>

                  {/* Bullet Points */}
                  {section.examples && (
                    <ul className="space-y-2 pl-2">
                      {section.examples.map((ex, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 mt-2 shrink-0" />
                          <span>{ex}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Table Data */}
                  {section.tableData && (
                    <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 my-4">
                      <table className="w-full text-left text-xs sm:text-sm">
                        <thead className="bg-indigo-50/80 dark:bg-indigo-950/60 text-indigo-900 dark:text-indigo-200 font-bold border-b border-slate-200 dark:border-slate-800">
                          <tr>
                            {section.tableData.headers.map((h, i) => (
                              <th key={i} className="px-4 py-3">{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                          {section.tableData.rows.map((row, i) => (
                            <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                              {row.map((cell, cI) => (
                                <td key={cI} className="px-4 py-3">{cell}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Callout Note Box */}
                  {section.callout && (
                    <div className="p-4 rounded-2xl bg-indigo-50/90 dark:bg-indigo-950/70 border border-indigo-200 dark:border-indigo-800 text-indigo-900 dark:text-indigo-200 text-xs sm:text-sm font-semibold leading-relaxed">
                      💡 {section.callout}
                    </div>
                  )}
                </div>
              ))}

            </div>
          )}


          {/* FORMAT 2: IMAGE VIEW */}
          {activeFormat === 'image' && (
            <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm space-y-4">
              
              {/* Image Control Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold">
                <div className="flex items-center gap-2">
                  <span className="text-slate-500">Page {imageIndex + 1} of {imagesList.length}</span>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setZoomLevel(Math.max(60, zoomLevel - 20))}
                    className="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg"
                    title="Zoom Out"
                  >
                    <ZoomOut className="w-4 h-4" />
                  </button>
                  <span className="px-2 text-slate-600 dark:text-slate-300">{zoomLevel}%</span>
                  <button
                    onClick={() => setZoomLevel(Math.min(200, zoomLevel + 20))}
                    className="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg"
                    title="Zoom In"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    disabled={imageIndex === 0}
                    onClick={() => setImageIndex(imageIndex - 1)}
                    className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 disabled:opacity-40"
                  >
                    Prev Page
                  </button>
                  <button
                    disabled={imageIndex === imagesList.length - 1}
                    onClick={() => setImageIndex(imageIndex + 1)}
                    className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white disabled:opacity-40"
                  >
                    Next Page
                  </button>
                </div>
              </div>

              {/* Main Image Canvas */}
              <div className="overflow-auto max-h-[600px] flex justify-center bg-slate-950 rounded-2xl p-4 border border-slate-800">
                <img
                  src={imagesList[imageIndex]}
                  alt={`Page ${imageIndex + 1}`}
                  style={{ width: `${zoomLevel}%` }}
                  className="rounded-xl shadow-2xl transition-all object-contain max-w-none"
                />
              </div>
            </div>
          )}


          {/* FORMAT 3: PDF VIEW */}
          {activeFormat === 'pdf' && (
            <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 shadow-sm space-y-4">
              
              {/* PDF Toolbar Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl bg-slate-900 text-white text-xs font-semibold">
                <div className="flex items-center gap-3">
                  <FileText className="w-4 h-4 text-rose-500" />
                  <span>Interactive Reader Mode</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setPdfCurrentPage(Math.max(1, pdfCurrentPage - 1))}
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span>Page {pdfCurrentPage} of {note.pdfPagesCount || 14}</span>
                  <button
                    onClick={() => setPdfCurrentPage(Math.min(note.pdfPagesCount || 14, pdfCurrentPage + 1))}
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <button
                  onClick={() => triggerDownload('pdf')}
                  className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </button>
              </div>

              {/* Simulated PDF Canvas Container */}
              <div className="relative aspect-4/5 w-full bg-slate-100 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 overflow-y-auto space-y-6 text-slate-900 dark:text-slate-100 shadow-inner">
                <div className="max-w-xl mx-auto bg-white dark:bg-slate-900 p-8 rounded-xl shadow-xl border border-slate-200 dark:border-slate-800 space-y-6 min-h-[500px]">
                  <div className="flex justify-between items-start border-b pb-4 border-slate-200 dark:border-slate-800">
                    <div>
                      <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">Official Document</span>
                      <h3 className="text-xl font-bold">{note.title}</h3>
                    </div>
                    <span className="text-xs font-mono text-slate-400">Page {pdfCurrentPage}</span>
                  </div>

                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {note.summary}
                  </p>

                  <div className="p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/40 text-xs text-indigo-900 dark:text-indigo-200">
                    This section covers verified study notes for {note.subject}. Full vector text rendering active.
                  </div>

                  <div className="pt-12 text-center text-[10px] text-slate-400 border-t border-slate-100 dark:border-slate-800">
                    StudyXNote Digital Publication • Page {pdfCurrentPage}
                  </div>
                </div>
              </div>

            </div>
          )}


          {/* 5. HELPFULNESS RATING & SHARE BAR */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Was this note helpful?</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setHelpfulVote('up');
                    setHelpfulCount(helpfulCount + (helpfulVote === 'up' ? 0 : 1));
                  }}
                  className={`p-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-all ${
                    helpfulVote === 'up'
                      ? 'bg-emerald-50 dark:bg-emerald-950 border-emerald-500 text-emerald-600'
                      : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <ThumbsUp className="w-4 h-4" />
                  <span>{helpfulCount}</span>
                </button>
                <button
                  onClick={() => setHelpfulVote('down')}
                  className={`p-2 rounded-xl border text-xs font-bold transition-all ${
                    helpfulVote === 'down'
                      ? 'bg-rose-50 dark:bg-rose-950 border-rose-500 text-rose-600'
                      : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <ThumbsDown className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Social Share */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-slate-400">Share:</span>
              {['Twitter', 'Facebook', 'LinkedIn', 'WhatsApp'].map((s, i) => (
                <button
                  key={i}
                  onClick={() => {
                    navigator.clipboard?.writeText(window.location.href);
                    setDownloadToast('✓ Note link copied to clipboard!');
                    setTimeout(() => setDownloadToast(null), 2500);
                  }}
                  className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-indigo-950 hover:text-indigo-600 transition-colors text-xs font-semibold"
                >
                  {s.charAt(0)}
                </button>
              ))}
            </div>
          </div>


          {/* 6. COMMENTS & DISCUSSION SECTION */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span>Discussion & Student Reviews</span>
              <span className="text-xs font-normal text-slate-400">({comments.length})</span>
            </h3>

            {/* Comment Box Input */}
            <form onSubmit={handleAddComment} className="space-y-3">
              <textarea
                rows={3}
                value={newCommentText}
                onChange={(e) => setNewCommentText(e.target.value)}
                placeholder="Ask a question or share feedback on this note..."
                className="w-full p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white text-sm outline-none focus:border-indigo-500 resize-none"
              />
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl font-bold text-xs text-white bg-indigo-600 hover:bg-indigo-700 transition-all flex items-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Post Comment</span>
                </button>
              </div>
            </form>

            {/* Comments List */}
            <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800">
              {comments.map((c) => (
                <div key={c.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center">
                        {c.userName.charAt(0)}
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-slate-900 dark:text-white">{c.userName}</h4>
                        <p className="text-[10px] text-slate-400">{c.userRole} • {c.date}</p>
                      </div>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed pl-10">
                    {c.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* RIGHT SIDEBAR */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* About This Note Card */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white tracking-wider uppercase">
              About This Note
            </h3>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between py-1 border-b border-slate-100 dark:border-slate-800">
                <span className="text-slate-400">Uploaded by</span>
                <span className="font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-1">
                  {note.uploadedBy.name}
                  {note.uploadedBy.verified && <UserCheck className="w-3.5 h-3.5 text-emerald-500" />}
                </span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-slate-100 dark:border-slate-800">
                <span className="text-slate-400">Subject</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">{note.subject}</span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-slate-100 dark:border-slate-800">
                <span className="text-slate-400">Level</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">{note.level}</span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-slate-100 dark:border-slate-800">
                <span className="text-slate-400">Added on</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">{note.uploadDate}</span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-slate-100 dark:border-slate-800">
                <span className="text-slate-400">Views</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">{note.views}</span>
              </div>
              <div className="flex items-center justify-between py-1">
                <span className="text-slate-400">Downloads</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">{note.downloads}</span>
              </div>
            </div>

            <button
              onClick={() => triggerDownload('pdf')}
              className="w-full py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-500/20 transition-all flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span>Download Note ({note.size})</span>
            </button>
          </div>

          {/* Table of Contents (For Text View) */}
          {note.textContent?.sections && (
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-4">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white tracking-wider uppercase">
                Contents
              </h3>

              <div className="space-y-1.5">
                {note.textContent.sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="block px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 hover:text-indigo-600 transition-colors"
                  >
                    {section.title}
                  </a>
                ))}
              </div>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
                >
                  <span>Go to Top</span>
                  <ArrowUp className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}

          {/* Related Notes Box */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white tracking-wider uppercase">
              Related Notes
            </h3>

            <div className="space-y-3">
              {relatedNotes.map((rNote) => (
                <div
                  key={rNote.id}
                  onClick={() => onSelectNote(rNote.id)}
                  className="p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-indigo-400 transition-all cursor-pointer flex items-center gap-3 group"
                >
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-600 flex items-center justify-center shrink-0">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div className="space-y-0.5 flex-1">
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-1">
                      {rNote.title}
                    </h4>
                    <p className="text-[10px] text-slate-400">
                      {rNote.subject}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => onNavigate('category', { categoryId: 'english-literature' })}
              className="w-full py-2.5 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline text-center block"
            >
              View All Notes →
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
