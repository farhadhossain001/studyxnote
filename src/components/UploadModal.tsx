import React, { useState } from 'react';
import { X, Upload, FileText, Image as ImageIcon, FileCode, CheckCircle2 } from 'lucide-react';
import { Note, NoteFormat, EducationLevelId } from '../types';

interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUploadSuccess: (newNote: Note) => void;
}

export const UploadModal: React.FC<UploadModalProps> = ({
  isOpen,
  onClose,
  onUploadSuccess,
}) => {
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [educationLevel, setEducationLevel] = useState<EducationLevelId>('university');
  const [category, setCategory] = useState('English Literature');
  const [subject, setSubject] = useState('English Grammar');
  const [format, setFormat] = useState<NoteFormat>('text');
  const [summary, setSummary] = useState('');
  const [tagsInput, setTagsInput] = useState('Grammar, Tenses, Exam Prep');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newNote: Note = {
      id: `uploaded-${Date.now()}`,
      title: title.trim(),
      subtitle: subtitle.trim() || 'Community contributed study guide.',
      educationLevel,
      category,
      subject,
      format,
      size: format === 'pdf' ? '2.8 MB' : format === 'image' ? '1.5 MB' : '850 KB',
      rating: 5.0,
      reviewCount: 1,
      downloads: 1,
      views: 12,
      uploadedBy: {
        name: 'You (Student Contributor)',
        role: 'Verified Contributor',
        verified: true,
      },
      uploadDate: 'Just now',
      readTime: '10 min read',
      level: 'Intermediate',
      tags: tagsInput.split(',').map((t) => t.trim()).filter(Boolean),
      featured: false,
      popular: false,
      latest: true,
      type: 'Guide',
      summary: summary || 'High-quality community notes created for exam preparation and quick revision.',
      textContent: format === 'text' ? {
        sections: [
          {
            id: 'section-1',
            title: '1. Key Concepts & Overview',
            content: summary || 'Detailed explanations, formulas, and structured study points contributed by student authors.',
            examples: ['Example 1: Core definition and real-world application.', 'Example 2: Practice problem statement and step solution.'],
            callout: 'Important Note: Remember to double check syllabus requirements before final exams!',
          },
        ],
      } : undefined,
      imageUrls: format === 'image' ? [
        'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=1200&q=80',
      ] : undefined,
      pdfUrl: format === 'pdf' ? 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' : undefined,
      pdfPagesCount: 10,
    };

    setSubmitted(true);
    setTimeout(() => {
      onUploadSuccess(newNote);
      setSubmitted(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="w-full max-w-xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
              <Upload className="w-4 h-4" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Share / Upload Note</h3>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-10 text-center space-y-3">
            <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto animate-bounce" />
            <h4 className="text-xl font-bold text-slate-900 dark:text-white">Note Published Successfully!</h4>
            <p className="text-sm text-slate-500 dark:text-slate-400">Your contribution is now live on StudyXNote for other students to learn from.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
            {/* Format Selection */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                Note Format / Type *
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'text', label: 'Text Note', icon: FileCode, desc: 'Rich formatted text' },
                  { id: 'image', label: 'Image Scan', icon: ImageIcon, desc: 'Handwritten photos' },
                  { id: 'pdf', label: 'PDF File', icon: FileText, desc: 'Document PDF' },
                ].map((item) => {
                  const Icon = item.icon;
                  const isSelected = format === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setFormat(item.id as NoteFormat)}
                      className={`p-3 rounded-xl border text-left flex flex-col items-center justify-center gap-1.5 transition-all ${
                        isSelected
                          ? 'border-indigo-600 bg-indigo-50/80 dark:bg-indigo-950/60 dark:border-indigo-500 text-indigo-600 dark:text-indigo-400'
                          : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="text-xs font-bold">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Title */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                Note Title *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Shakespeare - Hamlet Complete Summary"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:outline-none focus:border-indigo-500"
              />
            </div>

            {/* Education Level & Category */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                  Education Level
                </label>
                <select
                  value={educationLevel}
                  onChange={(e) => setEducationLevel(e.target.value as EducationLevelId)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-indigo-500"
                >
                  <option value="school">School (Class 6-12)</option>
                  <option value="college">College (HSC / A-Level)</option>
                  <option value="university">University (Degree / Honors)</option>
                  <option value="competitive">Competitive Exams</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                  Category
                </label>
                <input
                  type="text"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  placeholder="e.g. English Literature, Physics"
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            {/* Subject */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                Subject Name
              </label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g. English Grammar, Organic Chemistry"
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-indigo-500"
              />
            </div>

            {/* Summary / Content */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                Short Summary / Overview
              </label>
              <textarea
                rows={3}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Provide a quick explanation of what this study note covers..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:outline-none focus:border-indigo-500 resize-none"
              />
            </div>

            {/* Tags */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                Tags (comma separated)
              </label>
              <input
                type="text"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
                placeholder="Grammar, Exam, Cheat Sheet"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-indigo-500"
              />
            </div>

            {/* Submit Action */}
            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 shadow-md shadow-indigo-500/20 transition-all flex items-center gap-2"
              >
                <Upload className="w-4 h-4" />
                <span>Publish Note</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
