import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ChevronRight, 
  FileText, 
  Image as ImageIcon, 
  File as FileIcon, 
  CheckCircle2,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  List,
  ListOrdered,
  Quote,
  Link as LinkIcon,
  X,
  Calendar,
  Download,
  Eye,
  ChevronDown,
  BookOpen,
  Grid,
  Tag,
  Files
} from 'lucide-react';
import type { NoteType } from '../types';

export default function AddNewNote() {
  const [noteType, setNoteType] = useState<NoteType>('text');
  const [tags, setTags] = useState(['Reading Skill', 'Previous Questions', 'Important', 'Exam Preparation']);
  const [tagInput, setTagInput] = useState('');

  const handleAddTag = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault();
      if (!tags.includes(tagInput.trim())) {
        setTags([...tags, tagInput.trim()]);
      }
      setTagInput('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  return (
    <main className="p-8 flex-1 overflow-y-auto">
      
      {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Add New Note</h1>
          <div className="flex items-center text-sm text-gray-500">
            <span>Dashboard</span>
            <ChevronRight size={14} className="mx-1" />
            <span className="text-gray-900">Add New Note</span>
          </div>
        </div>

        <div className="flex flex-col xl:flex-row gap-6">
          {/* Left Column (Forms) */}
          <div className="flex-1 space-y-6">
            
            {/* Section 1: Select Category */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-lg font-semibold text-indigo-600 mb-6 flex items-center gap-2">
                1. Select Category
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">Academic Level</label>
                  <div className="relative">
                    <select className="w-full appearance-none bg-white border border-gray-200 text-gray-700 py-2.5 px-4 pr-8 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent">
                      <option>Honours</option>
                    </select>
                    <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">Year</label>
                  <div className="relative">
                    <select className="w-full appearance-none bg-white border border-gray-200 text-gray-700 py-2.5 px-4 pr-8 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent">
                      <option>1st Year</option>
                    </select>
                    <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">Course</label>
                  <div className="relative">
                    <select className="w-full appearance-none bg-white border border-gray-200 text-gray-700 py-2.5 px-4 pr-8 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent">
                      <option>English Reading Skill</option>
                    </select>
                    <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">Topic <span className="text-gray-400 font-normal">(Optional)</span></label>
                  <div className="relative">
                    <select className="w-full appearance-none bg-white border border-gray-200 text-gray-700 py-2.5 px-4 pr-8 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent">
                      <option>Previous Questions (2015-2024)</option>
                    </select>
                    <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Select a topic if this note is related to a specific topic.</p>
                </div>
              </div>
            </div>

            {/* Section 2: Note Information */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-lg font-semibold text-indigo-600 mb-6 flex items-center gap-2">
                2. Note Information
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">Note Title <span className="text-red-500">*</span></label>
                  <input 
                    type="text" 
                    defaultValue="English Reading Skill - Previous Questions (2015-2024)"
                    className="w-full bg-white border border-gray-200 text-gray-900 py-2.5 px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">Short Description <span className="text-gray-400 font-normal">(Optional)</span></label>
                  <input 
                    type="text" 
                    defaultValue="All important previous year questions with answers from 2015 to 2024."
                    className="w-full bg-white border border-gray-200 text-gray-900 py-2.5 px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Tags</label>
                <div className="flex flex-wrap items-center gap-2 p-2 bg-white border border-gray-200 rounded-lg focus-within:ring-2 focus-within:ring-indigo-500 focus-within:border-transparent transition-all">
                  {tags.map(tag => (
                    <span key={tag} className="flex items-center gap-1 bg-slate-100 text-slate-700 text-sm px-2.5 py-1 rounded-md">
                      {tag}
                      <button onClick={() => removeTag(tag)} className="text-slate-400 hover:text-slate-600">
                        <X size={14} />
                      </button>
                    </span>
                  ))}
                  <input 
                    type="text" 
                    placeholder="Add tag and press enter"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyDown={handleAddTag}
                    className="flex-1 min-w-[150px] bg-transparent border-none outline-none text-sm px-2 py-1"
                  />
                </div>
              </div>
            </div>

            {/* Section 3: Note Type */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-lg font-semibold text-indigo-600 flex items-center gap-2">
                3. Note Type
              </h2>
              <p className="text-sm text-gray-500 mb-6 mt-1">Choose the type of content you want to upload.</p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button 
                  onClick={() => setNoteType('text')}
                  className={`relative flex items-start gap-4 p-4 rounded-xl border-2 text-left transition-all ${
                    noteType === 'text' 
                      ? 'border-indigo-500 bg-indigo-50/30' 
                      : 'border-gray-100 hover:border-gray-200 bg-white'
                  }`}
                >
                  <div className={`p-2 rounded-lg ${noteType === 'text' ? 'bg-indigo-100 text-indigo-600' : 'bg-gray-100 text-gray-500'}`}>
                    <FileText size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 text-sm">Text Note</h3>
                    <p className="text-xs text-gray-500 mt-1">Write or paste text content with rich formatting.</p>
                  </div>
                  {noteType === 'text' && (
                    <div className="absolute top-2 right-2 text-indigo-500 bg-white rounded-full">
                      <CheckCircle2 size={20} className="fill-white" />
                    </div>
                  )}
                </button>

                <button 
                  onClick={() => setNoteType('image')}
                  className={`relative flex items-start gap-4 p-4 rounded-xl border-2 text-left transition-all ${
                    noteType === 'image' 
                      ? 'border-indigo-500 bg-indigo-50/30' 
                      : 'border-gray-100 hover:border-gray-200 bg-white'
                  }`}
                >
                  <div className={`p-2 rounded-lg ${noteType === 'image' ? 'bg-emerald-100 text-emerald-600' : 'bg-emerald-50 text-emerald-500'}`}>
                    <ImageIcon size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 text-sm">Image Note</h3>
                    <p className="text-xs text-gray-500 mt-1">Upload images like JPG, PNG, or WEBP.</p>
                  </div>
                </button>

                <button 
                  onClick={() => setNoteType('pdf')}
                  className={`relative flex items-start gap-4 p-4 rounded-xl border-2 text-left transition-all ${
                    noteType === 'pdf' 
                      ? 'border-indigo-500 bg-indigo-50/30' 
                      : 'border-gray-100 hover:border-gray-200 bg-white'
                  }`}
                >
                  <div className={`p-2 rounded-lg ${noteType === 'pdf' ? 'bg-rose-100 text-rose-600' : 'bg-rose-50 text-rose-500'}`}>
                    <FileIcon size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 text-sm">PDF Note</h3>
                    <p className="text-xs text-gray-500 mt-1">Upload PDF files up to 50MB each.</p>
                  </div>
                </button>
              </div>
            </div>

            {/* Section 4: Content */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-lg font-semibold text-indigo-600 mb-6 flex items-center gap-2">
                4. Content
              </h2>
              
              {noteType === 'text' && (
                <div className="border border-gray-200 rounded-lg overflow-hidden flex flex-col">
                  {/* Toolbar */}
                  <div className="bg-white border-b border-gray-200 p-2 flex flex-wrap items-center gap-1 text-gray-500">
                    <select className="text-sm bg-transparent border-none outline-none font-medium px-2 py-1 hover:bg-gray-50 rounded">
                      <option>Normal</option>
                      <option>Heading 1</option>
                      <option>Heading 2</option>
                    </select>
                    <div className="w-px h-5 bg-gray-200 mx-1"></div>
                    
                    <button className="p-1.5 hover:bg-gray-100 rounded text-gray-700 font-bold"><Bold size={16} /></button>
                    <button className="p-1.5 hover:bg-gray-100 rounded text-gray-700 italic"><Italic size={16} /></button>
                    <button className="p-1.5 hover:bg-gray-100 rounded text-gray-700 underline"><Underline size={16} /></button>
                    <button className="p-1.5 hover:bg-gray-100 rounded text-gray-700 line-through"><Strikethrough size={16} /></button>
                    
                    <div className="w-px h-5 bg-gray-200 mx-1"></div>
                    
                    <button className="p-1.5 hover:bg-gray-100 rounded text-gray-700"><List size={16} /></button>
                    <button className="p-1.5 hover:bg-gray-100 rounded text-gray-700"><ListOrdered size={16} /></button>
                    <button className="p-1.5 hover:bg-gray-100 rounded text-gray-700"><Quote size={16} /></button>
                    
                    <div className="w-px h-5 bg-gray-200 mx-1"></div>
                    
                    <button className="p-1.5 hover:bg-gray-100 rounded text-gray-700"><LinkIcon size={16} /></button>
                    <button className="p-1.5 hover:bg-gray-100 rounded text-gray-700"><ImageIcon size={16} /></button>
                  </div>
                  
                  {/* Editor Area */}
                  <textarea 
                    className="w-full min-h-[300px] p-6 text-sm text-gray-800 focus:outline-none resize-y"
                    defaultValue={`# English Reading Skill - Previous Questions (2015-2024)\n\n## 2015\n\n### Question 1\n\nLorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.`}
                  />
                </div>
              )}

              {noteType === 'image' && (
                <div className="border-2 border-dashed border-gray-200 rounded-lg p-12 flex flex-col items-center justify-center text-center bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-emerald-500 shadow-sm mb-4">
                    <ImageIcon size={32} />
                  </div>
                  <h3 className="text-sm font-semibold text-gray-900">Click or drag image to upload</h3>
                  <p className="text-xs text-gray-500 mt-2">Supports JPG, PNG, WEBP (Max 10MB)</p>
                </div>
              )}

              {noteType === 'pdf' && (
                <div className="border-2 border-dashed border-gray-200 rounded-lg p-12 flex flex-col items-center justify-center text-center bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-rose-500 shadow-sm mb-4">
                    <FileIcon size={32} />
                  </div>
                  <h3 className="text-sm font-semibold text-gray-900">Click or drag PDF to upload</h3>
                  <p className="text-xs text-gray-500 mt-2">Supports PDF only (Max 50MB)</p>
                </div>
              )}
            </div>

          </div>

          {/* Right Column (Sidebar) */}
          <div className="w-full xl:w-80 space-y-6">
            
            {/* Note Preview */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-semibold text-gray-900 mb-1">Note Preview</h3>
              <p className="text-xs text-gray-500 mb-4">This is how your note will appear to students.</p>
              
              <div className="border border-gray-100 rounded-xl p-5 shadow-sm bg-white">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-indigo-50 text-indigo-500 rounded-lg flex flex-col items-center justify-center shrink-0">
                    <FileText size={24} />
                    <span className="text-[10px] font-bold mt-0.5">PDF</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-gray-900 leading-snug">English Reading Skill - Previous Questions (2015-2024)</h4>
                    <div className="flex items-center gap-1.5 mt-2 text-xs text-gray-500 flex-wrap">
                      <FolderIcon />
                      <span>Honours</span>
                      <ChevronRight size={10} />
                      <span>1st Year</span>
                      <ChevronRight size={10} />
                      <span>English Reading Skill</span>
                    </div>
                    
                    <div className="flex gap-2 mt-3">
                      <span className="text-[10px] font-medium px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded">Previous Questions</span>
                      <span className="text-[10px] font-medium px-2 py-0.5 bg-orange-50 text-orange-600 rounded">Important</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between gap-4 mt-5 pt-4 border-t border-gray-100 text-xs text-gray-500">
                  <div className="flex items-center gap-1.5"><Calendar size={14} /> May 12, 2024</div>
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1"><FileText size={14} /> PDF</span>
                    <span className="flex items-center gap-1"><Download size={14} /> 4.2 MB</span>
                    <span className="flex items-center gap-1"><Eye size={14} /> 1.2K</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Upload Guidelines */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Upload Guidelines</h3>
              
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="text-indigo-500 mt-0.5"><FileText size={18} /></div>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900">Text Note</h4>
                    <p className="text-xs text-gray-500 mt-0.5">Best for typed notes, explanations, and study materials.</p>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <div className="text-emerald-500 mt-0.5"><ImageIcon size={18} /></div>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900">Image Note</h4>
                    <p className="text-xs text-gray-500 mt-0.5">Upload clear images. Supported formats: JPG, PNG, WEBP.</p>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <div className="text-rose-500 mt-0.5"><FileIcon size={18} /></div>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900">PDF Note</h4>
                    <p className="text-xs text-gray-500 mt-0.5">Max file size: 50MB. Supported format: PDF.</p>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <div className="text-blue-500 mt-0.5"><FileText size={18} /></div>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900">File Naming Tips</h4>
                    <p className="text-xs text-gray-500 mt-0.5">Use clear and descriptive names for better organization.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Quick Links</h3>
              
              <div className="space-y-1">
                <Link to="/courses" className="flex items-center justify-between p-2 hover:bg-slate-50 rounded-lg group transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-indigo-50 text-indigo-600 flex items-center justify-center">
                      <BookOpen size={16} />
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-gray-900 group-hover:text-indigo-600 transition-colors">Manage Courses</h4>
                      <p className="text-xs text-gray-500">Add, edit or delete courses</p>
                    </div>
                  </div>
                  <ChevronRight size={16} className="text-gray-400 group-hover:text-indigo-600 transition-colors" />
                </Link>
                
                <Link to="/categories" className="flex items-center justify-between p-2 hover:bg-slate-50 rounded-lg group transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-indigo-50 text-indigo-600 flex items-center justify-center">
                      <Grid size={16} />
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-gray-900 group-hover:text-indigo-600 transition-colors">Manage Topics</h4>
                      <p className="text-xs text-gray-500">Add or manage topics for courses</p>
                    </div>
                  </div>
                  <ChevronRight size={16} className="text-gray-400 group-hover:text-indigo-600 transition-colors" />
                </Link>
                
                <Link to="/tags" className="flex items-center justify-between p-2 hover:bg-slate-50 rounded-lg group transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-indigo-50 text-indigo-600 flex items-center justify-center">
                      <Tag size={16} />
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-gray-900 group-hover:text-indigo-600 transition-colors">Manage Tags</h4>
                      <p className="text-xs text-gray-500">Create or manage note tags</p>
                    </div>
                  </div>
                  <ChevronRight size={16} className="text-gray-400 group-hover:text-indigo-600 transition-colors" />
                </Link>
                
                <Link to="/notes" className="flex items-center justify-between p-2 hover:bg-slate-50 rounded-lg group transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-indigo-50 text-indigo-600 flex items-center justify-center">
                      <Files size={16} />
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-gray-900 group-hover:text-indigo-600 transition-colors">View All Notes</h4>
                      <p className="text-xs text-gray-500">Browse and manage all uploaded notes</p>
                    </div>
                  </div>
                  <ChevronRight size={16} className="text-gray-400 group-hover:text-indigo-600 transition-colors" />
                </Link>
              </div>
            </div>

          </div>
        </div>
        
        {/* Bottom Actions */}
        <div className="mt-8 flex items-center justify-end gap-4 border-t border-gray-200 pt-6">
          <button className="px-6 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            Cancel
          </button>
          <div className="flex rounded-lg overflow-hidden shadow-sm">
            <button className="px-6 py-2.5 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 transition-colors">
              Publish Note
            </button>
            <button className="px-2 py-2.5 text-white bg-indigo-600 border-l border-indigo-700 hover:bg-indigo-700 transition-colors flex items-center justify-center">
              <ChevronDown size={16} />
            </button>
          </div>
        </div>
    </main>
  );
}

// Simple folder icon SVG for the preview
function FolderIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z" />
    </svg>
  );
}
