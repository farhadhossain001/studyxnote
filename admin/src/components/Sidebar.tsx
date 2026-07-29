import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  Home,
  FilePlus,
  Files,
  BookOpen,
  Grid,
  Tag,
  FileText,
  Users,
  BarChart2,
  Settings,
  ChevronDown,
  ChevronRight
} from 'lucide-react';

export default function Sidebar() {
  const [academicOpen, setAcademicOpen] = useState(true);

  const menuItems = [
    { icon: <Home size={18} />, label: 'Dashboard', path: '/dashboard' },
    { icon: <FilePlus size={18} />, label: 'Add New Note', path: '/add-note' },
    { icon: <Files size={18} />, label: 'All Notes', path: '/notes' },
    { icon: <BookOpen size={18} />, label: 'Courses', path: '/courses' },
    { icon: <Grid size={18} />, label: 'Categories', path: '/categories' },
    { icon: <Tag size={18} />, label: 'Tags', path: '/tags' },
    { icon: <FileText size={18} />, label: 'Question Papers', path: '/question-papers' },
    { icon: <Users size={18} />, label: 'Users', path: '/users' },
    { icon: <BarChart2 size={18} />, label: 'Reports', path: '/reports' },
    { icon: <Settings size={18} />, label: 'Settings', path: '/settings' },
  ];

  return (
    <aside className="w-64 bg-[#1e1e2d] text-[#9899ac] flex flex-col h-screen fixed left-0 top-0 overflow-y-auto custom-scrollbar">
      {/* Logo Area */}
      <div className="p-6">
        <h1 className="text-xl font-bold text-white tracking-wide">StudyX <span className="text-indigo-400">Notes</span></h1>
        <p className="text-xs text-[#9899ac] mt-1">Admin Panel</p>
      </div>

      {/* Main Menu */}
      <div className="px-4 py-2">
        <p className="text-[11px] font-semibold text-[#6c6d86] uppercase tracking-wider mb-4 px-2">Main Menu</p>
        <ul className="space-y-1">
          {menuItems.map((item, index) => (
            <li key={index}>
              <NavLink
                to={item.path}
                className={({ isActive }) => `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                  isActive 
                    ? 'bg-indigo-600 text-white' 
                    : 'hover:bg-[#2b2b40] hover:text-white'
                }`}
              >
                {({ isActive }) => (
                  <>
                    <span className={isActive ? 'text-white' : 'text-[#6c6d86]'}>{item.icon}</span>
                    <span className="text-sm font-medium">{item.label}</span>
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>

      {/* Academic Structure */}
      <div className="px-4 py-4 mt-2">
        <p className="text-[11px] font-semibold text-[#6c6d86] uppercase tracking-wider mb-4 px-2">Academic Structure</p>
        
        {/* Honours Collapsible */}
        <div className="mb-1">
          <button 
            onClick={() => setAcademicOpen(!academicOpen)}
            className="w-full flex items-center justify-between px-3 py-2 text-sm font-medium text-[#9899ac] hover:text-white transition-colors rounded-lg hover:bg-[#2b2b40]"
          >
            <div className="flex items-center gap-2">
              {/* <span className="text-[#6c6d86]">♥</span>  Icon for Honours */}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#6c6d86]"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
              Honours
            </div>
            {academicOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          </button>
          
          {academicOpen && (
            <div className="mt-1 ml-4 border-l border-[#3a3b50] pl-2 space-y-1">
              <a href="#" className="flex items-center gap-2 px-3 py-2 text-sm text-indigo-400 bg-[#2b2b40]/50 rounded-lg">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-500"></div>
                1st Year
              </a>
              <a href="#" className="flex items-center gap-2 px-3 py-2 text-sm text-[#9899ac] hover:text-white rounded-lg hover:bg-[#2b2b40]">
                <div className="w-1.5 h-1.5 rounded-full border border-[#6c6d86]"></div>
                2nd Year
              </a>
              <a href="#" className="flex items-center gap-2 px-3 py-2 text-sm text-[#9899ac] hover:text-white rounded-lg hover:bg-[#2b2b40]">
                <div className="w-1.5 h-1.5 rounded-full border border-[#6c6d86]"></div>
                3rd Year
              </a>
              <a href="#" className="flex items-center gap-2 px-3 py-2 text-sm text-[#9899ac] hover:text-white rounded-lg hover:bg-[#2b2b40]">
                <div className="w-1.5 h-1.5 rounded-full border border-[#6c6d86]"></div>
                4th Year
              </a>
            </div>
          )}
        </div>

        {/* Others */}
        <div>
          <button className="w-full flex items-center justify-between px-3 py-2 text-sm font-medium text-[#9899ac] hover:text-white transition-colors rounded-lg hover:bg-[#2b2b40]">
            <div className="flex items-center gap-2">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#6c6d86]"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
              Others
            </div>
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <div className="mt-auto p-4">
        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl p-4 text-white">
          <p className="text-sm font-medium mb-1">Storage Usage</p>
          <div className="flex items-end gap-1 mb-3">
            <span className="text-lg font-bold">26.4 GB</span>
            <span className="text-xs text-indigo-100 mb-1">/ 100 GB</span>
          </div>
          
          <div className="w-full bg-white/20 rounded-full h-1.5 mb-2">
            <div className="bg-white h-1.5 rounded-full" style={{ width: '26%' }}></div>
          </div>
          <p className="text-xs text-indigo-100 mb-4">26%</p>
          
          <button className="w-full py-2 px-4 bg-white/10 hover:bg-white/20 transition-colors border border-white/20 rounded-lg text-sm font-medium">
            Upgrade Plan
          </button>
        </div>
      </div>
    </aside>
  );
}
