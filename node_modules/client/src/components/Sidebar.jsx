import React, { useState, useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext.jsx';
import { 
  LayoutDashboard, 
  UploadCloud, 
  BookOpen, 
  Presentation, 
  BookMarked, 
  FileBadge, 
  Briefcase, 
  Award, 
  GraduationCap, 
  UserCheck, 
  Trophy, 
  LogOut, 
  ChevronLeft, 
  ChevronRight 
} from 'lucide-react';

const Sidebar = () => {
  const { user, logout } = useContext(AuthContext);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, route: '/' },
    { name: 'Research Upload', icon: UploadCloud, route: '/upload' },
    { name: 'Publications', icon: BookOpen, route: '/publications' },
    { name: 'Conferences', icon: Presentation, route: '/conferences' },
    { name: 'Books / Book Chapters', icon: BookMarked, route: '/books' },
    { name: 'Patents', icon: FileBadge, route: '/patents' },
    { name: 'Consultancy Projects', icon: Briefcase, route: '/consultancy' },
    { name: 'Funded Projects', icon: Award, route: '/funded-projects' },
    { name: 'Research Scholars', icon: GraduationCap, route: '/scholars' },
    { name: 'Research Supervisors', icon: UserCheck, route: '/supervisors' },
    { name: 'Research Awards', icon: Trophy, route: '/awards' },
  ];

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
    <aside 
      className={`glass-panel h-screen text-slate-300 flex flex-col justify-between border-r border-slate-800 transition-all duration-300 ${
        isCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      <div className="flex flex-col flex-1 min-h-0">
        {/* Logo / Header */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-slate-800/80 flex-shrink-0">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="p-2 bg-indigo-600/20 text-indigo-400 rounded-xl">
              <GraduationCap className="w-6 h-6 flex-shrink-0" />
            </div>
            {!isCollapsed && (
              <span className="font-display font-semibold text-lg bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-300 bg-clip-text text-transparent tracking-wide whitespace-nowrap">
                SRMIST Research
              </span>
            )}
          </div>
          
          <button 
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-1.5 rounded-lg bg-slate-800/50 hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
          >
            {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Navigation Items (Scrollable when overflowed) */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1.5 scrollbar-thin">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.route}
                className={({ isActive }) => 
                  `w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group text-left ${
                    isActive 
                      ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20 font-medium' 
                      : 'hover:bg-slate-800/60 hover:text-slate-100 text-slate-400'
                  }`
                }
              >
                <Icon className="w-5 h-5 flex-shrink-0 transition-transform duration-200 group-hover:scale-105" />
                {!isCollapsed && <span className="text-xs font-sans tracking-wide truncate">{item.name}</span>}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Footer Profile Section */}
      <div className="p-3 border-t border-slate-800/80 flex-shrink-0">
        <div className="flex items-center gap-3 px-3 py-3 overflow-hidden">
          <div className="w-9 h-9 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center font-display font-semibold text-indigo-400 flex-shrink-0">
            {getInitials(user?.name)}
          </div>
          {!isCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-slate-200 truncate">{user?.name || 'Academic User'}</p>
              <p className="text-[10px] text-slate-500 truncate">{user?.role || 'Portal Member'}</p>
            </div>
          )}
          {!isCollapsed && (
            <button 
              onClick={logout}
              title="Logout"
              className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
