import React from 'react';
import { 
  Users, 
  Files, 
  BookOpen, 
  HardDrive,
  TrendingUp,
  Clock,
  MoreVertical,
  ChevronRight,
  Download,
  Eye
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const chartData = [
  { name: 'Jan', notes: 40, users: 24 },
  { name: 'Feb', notes: 30, users: 13 },
  { name: 'Mar', notes: 20, users: 98 },
  { name: 'Apr', notes: 27, users: 39 },
  { name: 'May', notes: 18, users: 48 },
  { name: 'Jun', notes: 23, users: 38 },
  { name: 'Jul', notes: 34, users: 43 },
];

const recentNotes = [
  {
    id: 1,
    title: 'English Reading Skill - Previous Questions (2015-2024)',
    course: 'Honours 1st Year',
    type: 'PDF',
    size: '4.2 MB',
    views: '1.2K',
    date: 'May 12, 2024',
    status: 'Published'
  },
  {
    id: 2,
    title: 'Introduction to Psychology - Chapter 1 Notes',
    course: 'Honours 1st Year',
    type: 'Text',
    size: '12 KB',
    views: '850',
    date: 'May 10, 2024',
    status: 'Published'
  },
  {
    id: 3,
    title: 'Advanced Calculus Formula Sheet',
    course: 'Honours 2nd Year',
    type: 'Image',
    size: '2.8 MB',
    views: '2.1K',
    date: 'May 08, 2024',
    status: 'Published'
  },
  {
    id: 4,
    title: 'Macroeconomics Final Term Suggestions',
    course: 'Honours 3rd Year',
    type: 'PDF',
    size: '1.5 MB',
    views: '450',
    date: 'May 05, 2024',
    status: 'Draft'
  }
];

export default function Dashboard() {
  return (
    <main className="p-8 flex-1 overflow-y-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Dashboard Overview</h1>
        <div className="flex items-center text-sm text-gray-500">
          <span className="text-gray-900">Dashboard</span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
            <Files size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500 mb-1">Total Notes</p>
            <h3 className="text-2xl font-bold text-gray-900">1,248</h3>
            <p className="text-xs text-emerald-600 font-medium flex items-center gap-1 mt-1">
              <TrendingUp size={12} /> +12% this month
            </p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <Users size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500 mb-1">Total Students</p>
            <h3 className="text-2xl font-bold text-gray-900">8,432</h3>
            <p className="text-xs text-emerald-600 font-medium flex items-center gap-1 mt-1">
              <TrendingUp size={12} /> +5.4% this month
            </p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
            <BookOpen size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500 mb-1">Active Courses</p>
            <h3 className="text-2xl font-bold text-gray-900">156</h3>
            <p className="text-xs text-gray-500 font-medium mt-1">
              Across 4 academic years
            </p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
            <HardDrive size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500 mb-1">Storage Used</p>
            <h3 className="text-2xl font-bold text-gray-900">26.4 GB</h3>
            <p className="text-xs text-gray-500 font-medium mt-1">
              Of 100 GB Total (26%)
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-8">
        {/* Chart */}
        <div className="xl:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Platform Activity</h2>
            <select className="bg-gray-50 border border-gray-200 text-gray-700 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block p-2">
              <option>Last 7 months</option>
              <option>This Year</option>
            </select>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={chartData}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="colorNotes" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="users" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorUsers)" />
                <Area type="monotone" dataKey="notes" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorNotes)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Popular Categories */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Popular Categories</h2>
            <button className="text-gray-400 hover:text-indigo-600 transition-colors">
              <MoreVertical size={20} />
            </button>
          </div>
          
          <div className="space-y-5 flex-1">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                <div>
                  <h4 className="text-sm font-medium text-gray-900">English Literature</h4>
                  <p className="text-xs text-gray-500">Honours 1st Year</p>
                </div>
              </div>
              <span className="text-sm font-semibold text-gray-700">342 Notes</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                <div>
                  <h4 className="text-sm font-medium text-gray-900">Accounting</h4>
                  <p className="text-xs text-gray-500">Honours 2nd Year</p>
                </div>
              </div>
              <span className="text-sm font-semibold text-gray-700">284 Notes</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                <div>
                  <h4 className="text-sm font-medium text-gray-900">Political Science</h4>
                  <p className="text-xs text-gray-500">Honours 3rd Year</p>
                </div>
              </div>
              <span className="text-sm font-semibold text-gray-700">195 Notes</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-rose-500"></div>
                <div>
                  <h4 className="text-sm font-medium text-gray-900">Economics</h4>
                  <p className="text-xs text-gray-500">Honours 1st Year</p>
                </div>
              </div>
              <span className="text-sm font-semibold text-gray-700">156 Notes</span>
            </div>
          </div>

          <button className="w-full mt-6 py-2.5 bg-gray-50 hover:bg-gray-100 text-sm font-medium text-gray-700 rounded-lg transition-colors border border-gray-200">
            View All Categories
          </button>
        </div>
      </div>

      {/* Recent Notes Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Recently Added Notes</h2>
          <button className="text-sm font-medium text-indigo-600 hover:text-indigo-700 flex items-center gap-1 transition-colors">
            View All <ChevronRight size={16} />
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                <th className="px-6 py-4 font-medium">Note Title</th>
                <th className="px-6 py-4 font-medium">Course</th>
                <th className="px-6 py-4 font-medium">Type & Size</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {recentNotes.map((note) => (
                <tr key={note.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                        note.type === 'PDF' ? 'bg-rose-50 text-rose-500' :
                        note.type === 'Text' ? 'bg-indigo-50 text-indigo-500' :
                        'bg-emerald-50 text-emerald-500'
                      }`}>
                        <Files size={20} />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900 line-clamp-1">{note.title}</p>
                        <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-1">
                          <Clock size={12} /> {note.date}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-gray-700">{note.course}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-1">
                      <span className="text-sm text-gray-700">{note.type}</span>
                      <span className="text-xs text-gray-500">{note.size}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                      note.status === 'Published' 
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                        : 'bg-amber-50 text-amber-700 border border-amber-200'
                    }`}>
                      {note.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2 text-gray-400">
                      <button className="p-1.5 hover:bg-gray-100 hover:text-indigo-600 rounded transition-colors" title="View">
                        <Eye size={16} />
                      </button>
                      <button className="p-1.5 hover:bg-gray-100 hover:text-indigo-600 rounded transition-colors" title="Download">
                        <Download size={16} />
                      </button>
                      <button className="p-1.5 hover:bg-gray-100 hover:text-gray-900 rounded transition-colors">
                        <MoreVertical size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
