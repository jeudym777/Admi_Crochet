import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navber() {
  const location = useLocation();
  
  const navItems = [
    { path: '/', icon: 'bi-speedometer2', label: 'Dashboard' },
    { path: '/create-post', icon: 'bi-plus-circle', label: 'Create Post' },
  ];

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-slate-900 text-white flex flex-col z-40">
      {/* Logo */}
      <div className="p-6 border-b border-slate-700/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
            <i className="bi bi-grid-fill text-white text-lg"></i>
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight">CrochetApp</h1>
            <p className="text-xs text-slate-400">CRUD Panel</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-4 py-2">
          Menu
        </p>
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`sidebar-link ${isActive(item.path) ? 'active' : ''}`}
          >
            <i className={`bi ${item.icon} text-lg`}></i>
            <span>{item.label}</span>
          </Link>
        ))}

        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-4 py-2 mt-4">
          Statistics
        </p>
        <div className="px-4 py-3">
          <DashboardStats />
        </div>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-slate-700/50">
        <div className="flex items-center gap-3 px-2">
          <div className="w-8 h-8 bg-slate-600 rounded-full flex items-center justify-center">
            <i className="bi bi-person-fill text-white text-sm"></i>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">Admin</p>
            <p className="text-xs text-slate-400 truncate">CRUD Manager</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

function DashboardStats() {
  // This would ideally come from Redux, but for now show static
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="text-slate-400">Total Posts</span>
        <span className="text-white font-semibold" id="total-posts-count">-</span>
      </div>
      <div className="w-full bg-slate-700 rounded-full h-1.5">
        <div className="bg-indigo-500 h-1.5 rounded-full" style={{ width: '0%' }} id="progress-bar"></div>
      </div>
    </div>
  );
}