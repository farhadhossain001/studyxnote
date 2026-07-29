import React from 'react';
import { Menu, Search, Bell } from 'lucide-react';

export default function TopBar() {
  return (
    <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-6 sticky top-0 z-10">
      <div className="flex items-center gap-4 flex-1">
        <button className="p-2 text-gray-500 hover:bg-gray-50 rounded-lg transition-colors">
          <Menu size={20} />
        </button>
        
        <div className="relative max-w-md w-full">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={16} className="text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border-none bg-slate-50 text-sm rounded-lg focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-colors"
            placeholder="Search notes, courses, students..."
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <button className="relative p-2 text-gray-500 hover:bg-gray-50 rounded-lg transition-colors">
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-3.5 h-3.5 bg-indigo-500 border-2 border-white rounded-full flex items-center justify-center text-[8px] font-bold text-white">3</span>
        </button>

        <div className="flex items-center gap-3 border-l border-gray-100 pl-6 cursor-pointer">
          <img
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
            alt="Kowshik Singha"
            className="w-9 h-9 rounded-full object-cover"
          />
          <div className="hidden md:block">
            <p className="text-sm font-semibold text-gray-700">Kowshik Singha</p>
            <p className="text-xs text-gray-500">Admin</p>
          </div>
        </div>
      </div>
    </header>
  );
}
