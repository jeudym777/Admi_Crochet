import React from 'react';
import Navber from './Navber';
import { Outlet } from 'react-router-dom';

export default function RootLayout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navber />
      <div className="ml-64 min-h-screen">
        {/* Top bar */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 sticky top-0 z-30">
          <div>
            <h2 className="text-lg font-semibold text-gray-800" id="page-title">
              Dashboard
            </h2>
            <p className="text-sm text-gray-500" id="page-subtitle">
              Manage your posts
            </p>
          </div>
          <div className="flex items-center gap-4">
            <button className="btn-secondary text-sm py-2 px-3">
              <i className="bi bi-arrow-clockwise mr-1"></i>
              Refresh
            </button>
            <div className="relative">
              <div className="w-9 h-9 bg-indigo-100 rounded-full flex items-center justify-center cursor-pointer hover:bg-indigo-200 transition-colors">
                <i className="bi bi-bell text-indigo-600 text-sm"></i>
              </div>
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-white text-[10px] font-bold">3</span>
            </div>
          </div>
        </header>

        {/* Main content */}
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}