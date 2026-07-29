/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import AddNewNote from './components/AddNewNote';
import Dashboard from './components/Dashboard';
import PlaceholderPage from './components/PlaceholderPage';

export default function App() {
  return (
    <div className="flex bg-[#f8f9fa] min-h-screen">
      <Sidebar />
      <div className="flex-1 ml-64 flex flex-col">
        <TopBar />
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/add-note" element={<AddNewNote />} />
          <Route path="/notes" element={<PlaceholderPage title="All Notes" />} />
          <Route path="/courses" element={<PlaceholderPage title="Courses" />} />
          <Route path="/categories" element={<PlaceholderPage title="Categories" />} />
          <Route path="/tags" element={<PlaceholderPage title="Tags" />} />
          <Route path="/question-papers" element={<PlaceholderPage title="Question Papers" />} />
          <Route path="/users" element={<PlaceholderPage title="Users" />} />
          <Route path="/reports" element={<PlaceholderPage title="Reports" />} />
          <Route path="/settings" element={<PlaceholderPage title="Settings" />} />
        </Routes>
      </div>
    </div>
  );
}
