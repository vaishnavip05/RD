import React, { useContext } from 'react';
import Sidebar from '../components/Sidebar.jsx';
import { AuthContext } from '../context/AuthContext.jsx';
import { Bell, Search, LogOut, Info } from 'lucide-react';

const MainLayout = ({ children }) => {
  const { user, logout } = useContext(AuthContext);

  // Helper to extract initials from the user's name
  const getInitials = (name) => {
    if (!name) return 'U';
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name[0].toUpperCase();
  };

  return (
    <div className="flex h-screen overflow-hidden bg-[#070a13] text-slate-100">
      {/* Collapsible Left Sidebar */}
      <Sidebar />

      {/* Main View Container */}
      <div className="flex-1 flex flex-col overflow-hidden">
        
        {/* Top Navigation Bar */}
        <header className="h-16 flex items-center justify-between px-6 border-b border-slate-800/80 glass-panel flex-shrink-0 z-20">
          
          {/* Project Title (Left) */}
          <div className="flex items-center gap-3">
            <span className="hidden md:inline font-display font-bold text-base text-slate-100 tracking-wide">
              SRMIST Research Management Portal
            </span>
            <span className="inline md:hidden font-display font-bold text-sm text-indigo-400">
              SRMIST RMP
            </span>
          </div>

          {/* Global Search Bar (UI only) (Center) */}
          <div className="relative w-64 md:w-80">
            <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-slate-500" />
            <input 
              type="text" 
              placeholder="Search researchers, projects..." 
              className="w-full bg-slate-900/60 hover:bg-slate-900 focus:bg-[#070a13] border border-slate-800 focus:border-indigo-500/50 rounded-xl py-2 pl-10 pr-4 text-xs text-slate-200 placeholder-slate-600 outline-none transition-all duration-200"
            />
          </div>

          {/* User Details & Actions (Right) */}
          <div className="flex items-center gap-4">
            
            {/* Quick alert notifications badge */}
            <button className="p-2 text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 rounded-xl relative transition-all duration-200 cursor-pointer">
              <Bell className="w-4.5 h-4.5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></span>
            </button>
            
            <div className="hidden sm:block h-6 w-px bg-slate-800/80"></div>

            {/* Profile Avatar & Metadata */}
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex flex-col text-right">
                <span className="text-xs font-semibold text-slate-200 truncate max-w-36">{user?.name || 'Academic Member'}</span>
                <span className="text-[10px] text-indigo-400 font-medium">{user?.role || 'Guest'}</span>
              </div>
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center font-display font-bold text-xs text-white shadow-lg shadow-indigo-500/10 flex-shrink-0">
                {getInitials(user?.name)}
              </div>
            </div>

            <div className="h-6 w-px bg-slate-800/80"></div>

            {/* Logout button */}
            <button 
              onClick={logout}
              title="Logout session"
              className="p-2 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-all duration-200 cursor-pointer"
            >
              <LogOut className="w-4.5 h-4.5" />
            </button>
          </div>
        </header>

        {/* Content Body viewport */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8 bg-[#04060b]">
          <div className="max-w-7xl mx-auto space-y-8 pb-12">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
