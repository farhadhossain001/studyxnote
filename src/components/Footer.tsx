import React from 'react';
import { Sparkles, Facebook, Twitter, Instagram, Youtube, Send, Heart } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string, params?: Record<string, any>) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 pt-16 pb-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 mb-12">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div 
              onClick={() => onNavigate('home')} 
              className="flex items-center gap-2.5 cursor-pointer inline-flex"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white font-black text-xl shadow-md">
                <Sparkles className="w-5 h-5 text-indigo-100" />
              </div>
              <span className="text-2xl font-black tracking-tight text-white">
                study<span className="text-indigo-400">x</span>note
              </span>
            </div>
            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              Your ultimate study companion. High-quality curated notes for school, college, and university students across every subject, every level, every time.
            </p>
            <div className="flex items-center gap-3 pt-2">
              {[
                { icon: Facebook, href: '#', label: 'Facebook' },
                { icon: Twitter, href: '#', label: 'Twitter' },
                { icon: Instagram, href: '#', label: 'Instagram' },
                { icon: Youtube, href: '#', label: 'Youtube' },
                { icon: Send, href: '#', label: 'Telegram' },
              ].map((s, i) => {
                const Icon = s.icon;
                return (
                  <a
                    key={i}
                    href={s.href}
                    aria-label={s.label}
                    className="w-9 h-9 rounded-lg bg-slate-900 hover:bg-indigo-600 hover:text-white text-slate-400 flex items-center justify-center transition-all"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-sm tracking-wider uppercase mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-indigo-400 transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('category', { categoryId: 'english-literature' })} className="hover:text-indigo-400 transition-colors">
                  Notes
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('courses')} className="hover:text-indigo-400 transition-colors">
                  Courses
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('subjects')} className="hover:text-indigo-400 transition-colors">
                  Subjects
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('universities')} className="hover:text-indigo-400 transition-colors">
                  Universities
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('blog')} className="hover:text-indigo-400 transition-colors">
                  Blog
                </button>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white font-bold text-sm tracking-wider uppercase mb-4">Categories</h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              {['School', 'College', 'University', 'Competitive Exams', 'Professionals'].map((cat, i) => (
                <li key={i}>
                  <button 
                    onClick={() => onNavigate('category', { categoryId: 'english-literature' })} 
                    className="hover:text-indigo-400 transition-colors"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources & Support */}
          <div>
            <h3 className="text-white font-bold text-sm tracking-wider uppercase mb-4">Resources</h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              {['Study Tips', 'Exam Preparation', 'Previous Year Questions', 'Books & Guides', 'FAQ & Help'].map((res, i) => (
                <li key={i}>
                  <button onClick={() => onNavigate('resources')} className="hover:text-indigo-400 transition-colors">
                    {res}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2024 StudyXNote. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for students worldwide
          </p>
        </div>
      </div>
    </footer>
  );
};
