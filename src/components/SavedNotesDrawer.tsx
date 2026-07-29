import React from 'react';
import { X, Bookmark, Trash2, ArrowRight, Download, FileText, Image as ImageIcon, FileCode } from 'lucide-react';
import { Note } from '../types';

interface SavedNotesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedNotes: Note[];
  onRemoveNote: (noteId: string) => void;
  onSelectNote: (noteId: string) => void;
}

export const SavedNotesDrawer: React.FC<SavedNotesDrawerProps> = ({
  isOpen,
  onClose,
  savedNotes,
  onRemoveNote,
  onSelectNote,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/50 backdrop-blur-xs transition-opacity animate-in fade-in">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div 
          className="w-screen max-w-md bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                <Bookmark className="w-4 h-4 fill-indigo-600 dark:fill-indigo-400" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white text-base">My Saved Notes</h3>
                <p className="text-xs text-slate-400">{savedNotes.length} notes in your library</p>
              </div>
            </div>
            <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {savedNotes.length > 0 ? (
              savedNotes.map((note) => {
                const formatIcon =
                  note.format === 'pdf' ? (
                    <FileText className="w-4 h-4 text-red-500" />
                  ) : note.format === 'image' ? (
                    <ImageIcon className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <FileCode className="w-4 h-4 text-indigo-500" />
                  );

                return (
                  <div
                    key={note.id}
                    className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 hover:border-indigo-300 dark:hover:border-indigo-800 transition-all flex items-start justify-between gap-3 group"
                  >
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center gap-2">
                        {formatIcon}
                        <h4 
                          onClick={() => {
                            onSelectNote(note.id);
                            onClose();
                          }}
                          className="text-sm font-bold text-slate-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 cursor-pointer line-clamp-1"
                        >
                          {note.title}
                        </h4>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {note.subject} • {note.size}
                      </p>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={() => {
                          onSelectNote(note.id);
                          onClose();
                        }}
                        className="p-1.5 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950 rounded-lg"
                        title="View Note"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onRemoveNote(note.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg transition-colors"
                        title="Remove from saved"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="py-20 text-center space-y-3 text-slate-400">
                <Bookmark className="w-12 h-12 mx-auto text-slate-300 dark:text-slate-700" />
                <h4 className="text-sm font-bold text-slate-700 dark:text-slate-300">Your library is empty</h4>
                <p className="text-xs text-slate-500 max-w-xs mx-auto">
                  Click the bookmark icon on any note to save it here for quick offline access during study sessions.
                </p>
              </div>
            )}
          </div>

          {/* Footer CTA */}
          <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900">
            <button
              onClick={onClose}
              className="w-full py-2.5 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              Close Drawer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
