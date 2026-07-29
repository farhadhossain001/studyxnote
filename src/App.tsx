import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { CategoryPage } from './components/CategoryPage';
import { NoteDetailPage } from './components/NoteDetailPage';
import { CoursesPage } from './components/CoursesPage';
import { SearchModal } from './components/SearchModal';
import { UploadModal } from './components/UploadModal';
import { AuthModal } from './components/AuthModal';
import { SavedNotesDrawer } from './components/SavedNotesDrawer';
import { MOCK_NOTES, CATEGORIES, MOCK_COURSES } from './data/mockData';
import { Note } from './types';

export default function App() {
  // Navigation State
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('english-literature');
  const [selectedNoteId, setSelectedNoteId] = useState<string>('the-tense-grammar');
  const [categorySearchQuery, setCategorySearchQuery] = useState<string>('');
  const [educationLevelFilter, setEducationLevelFilter] = useState<string | undefined>(undefined);

  // App Data State (supports user uploads)
  const [notes, setNotes] = useState<Note[]>(MOCK_NOTES);
  const [courses] = useState(MOCK_COURSES);

  // Saved Notes (Bookmarks) State
  const [savedNoteIds, setSavedNoteIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('studyxnote_saved');
      return saved ? JSON.parse(saved) : ['the-tense-grammar', 'calculus-1-complete'];
    } catch {
      return ['the-tense-grammar', 'calculus-1-complete'];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('studyxnote_saved', JSON.stringify(savedNoteIds));
    } catch (e) {
      console.error(e);
    }
  }, [savedNoteIds]);

  // Dark Mode State
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('studyxnote_theme') === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.classList.add('theme-transition');

    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('studyxnote_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('studyxnote_theme', 'light');
    }

    const transitionTimeout = setTimeout(() => {
      document.documentElement.classList.remove('theme-transition');
    }, 300);

    return () => clearTimeout(transitionTimeout);
  }, [darkMode]);

  // User Auth State
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);

  // Modal Open States
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isSavedDrawerOpen, setIsSavedDrawerOpen] = useState(false);

  // Router handler
  const handleNavigate = (page: string, params?: Record<string, any>) => {
    setCurrentPage(page);
    
    if (params?.categoryId) {
      setSelectedCategoryId(params.categoryId);
    } else if (params?.educationLevel) {
      // Find the first category that matches the education level so we don't just show 'English Literature' empty
      const firstCatForLevel = CATEGORIES.find(c => c.educationLevel === params.educationLevel);
      if (firstCatForLevel) {
        setSelectedCategoryId(firstCatForLevel.id);
      }
    }

    if (params?.noteId) {
      setSelectedNoteId(params.noteId);
    }
    if (params?.query) {
      setCategorySearchQuery(params.query);
    } else {
      setCategorySearchQuery('');
    }
    if (params?.educationLevel) {
      setEducationLevelFilter(params.educationLevel);
    } else {
      setEducationLevelFilter(undefined);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectNote = (noteId: string) => {
    setSelectedNoteId(noteId);
    setCurrentPage('note-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleSaveNote = (note: Note) => {
    setSavedNoteIds((prev) =>
      prev.includes(note.id) ? prev.filter((id) => id !== note.id) : [...prev, note.id]
    );
  };

  const handleUploadSuccess = (newNote: Note) => {
    setNotes((prev) => [newNote, ...prev]);
    handleSelectNote(newNote.id);
  };

  // Find active data objects
  const currentCategory =
    CATEGORIES.find((c) => c.id === selectedCategoryId) || CATEGORIES[0];
  const currentNote =
    notes.find((n) => n.id === selectedNoteId) || notes[0];
  const relatedNotes = notes
    .filter((n) => n.id !== currentNote.id && (n.category === currentNote.category || n.subject === currentNote.subject))
    .slice(0, 3);
  const savedNotesList = notes.filter((n) => savedNoteIds.includes(n.id));

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-200 flex flex-col">
      
      {/* Header Navbar */}
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
        savedCount={savedNoteIds.length}
        onOpenSavedDrawer={() => setIsSavedDrawerOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenUpload={() => setIsUploadOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
        user={user}
        onSignOut={() => setUser(null)}
      />

      {/* Main Page View Router */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            notes={notes}
            courses={courses}
            onNavigate={handleNavigate}
            onSelectNote={handleSelectNote}
            onToggleSaveNote={handleToggleSaveNote}
            savedNoteIds={savedNoteIds}
            darkMode={darkMode}
          />
        )}

        {(currentPage === 'category' || currentPage === 'subjects' || currentPage === 'universities') && (
          <CategoryPage
            category={currentCategory}
            notes={notes}
            courses={courses}
            initialQuery={categorySearchQuery}
            initialEducationLevel={educationLevelFilter}
            onSelectNote={handleSelectNote}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'note-detail' && (
          <NoteDetailPage
            note={currentNote}
            relatedNotes={relatedNotes}
            onSelectNote={handleSelectNote}
            onNavigate={handleNavigate}
            isSaved={savedNoteIds.includes(currentNote.id)}
            onToggleSave={() => handleToggleSaveNote(currentNote)}
          />
        )}

        {(currentPage === 'courses' || currentPage === 'resources' || currentPage === 'blog') && (
          <CoursesPage courses={courses} onNavigate={handleNavigate} />
        )}
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Modals & Drawers */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        notes={notes}
        onSelectNote={handleSelectNote}
      />

      <UploadModal
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        onUploadSuccess={handleUploadSuccess}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={(u) => setUser(u)}
      />

      <SavedNotesDrawer
        isOpen={isSavedDrawerOpen}
        onClose={() => setIsSavedDrawerOpen(false)}
        savedNotes={savedNotesList}
        onRemoveNote={(id) => setSavedNoteIds((prev) => prev.filter((sId) => sId !== id))}
        onSelectNote={handleSelectNote}
      />

    </div>
  );
}
