import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext.jsx';
import MainLayout from '../layouts/MainLayout.jsx';
import { 
  BookOpen, 
  Presentation, 
  BookMarked, 
  FileBadge, 
  Briefcase, 
  Award, 
  GraduationCap, 
  UserCheck, 
  Trophy,
  ArrowRight,
  Plus,
  ArrowUpRight
} from 'lucide-react';

const Dashboard = () => {
  const { user } = useContext(AuthContext);

  // Format today's date nicely (e.g. Sunday, August 2, 2026)
  const getFormattedDate = () => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date().toLocaleDateString('en-US', options);
  };

  // Dashboard Overview Cards definition
  const statCards = [
    { title: 'Publications', count: 142, icon: BookOpen, route: '/publications', color: 'indigo' },
    { title: 'Conferences', count: 68, icon: Presentation, route: '/conferences', color: 'purple' },
    { title: 'Books / Book Chapters', count: 24, icon: BookMarked, route: '/books', color: 'emerald' },
    { title: 'Patents', count: 12, icon: FileBadge, route: '/patents', color: 'amber' },
    { title: 'Consultancy Projects', count: 18, icon: Briefcase, route: '/consultancy', color: 'rose' },
    { title: 'Funded Projects', count: 35, icon: Award, route: '/funded-projects', color: 'cyan' },
    { title: 'Research Scholars', count: 196, icon: GraduationCap, route: '/scholars', color: 'teal' },
    { title: 'Research Supervisors', count: 54, icon: UserCheck, route: '/supervisors', color: 'pink' },
    { title: 'Research Awards', count: 16, icon: Trophy, route: '/awards', color: 'yellow' },
  ];

  // Colors mapping for premium borders and accents
  const colors = {
    indigo: { bg: 'bg-indigo-500/10', text: 'text-indigo-400', border: 'hover:border-indigo-500/30' },
    purple: { bg: 'bg-purple-500/10', text: 'text-purple-400', border: 'hover:border-purple-500/30' },
    emerald: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'hover:border-emerald-500/30' },
    amber: { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'hover:border-amber-500/30' },
    rose: { bg: 'bg-rose-500/10', text: 'text-rose-400', border: 'hover:border-rose-500/30' },
    cyan: { bg: 'bg-cyan-500/10', text: 'text-cyan-400', border: 'hover:border-cyan-500/30' },
    teal: { bg: 'bg-teal-500/10', text: 'text-teal-400', border: 'hover:border-teal-500/30' },
    pink: { bg: 'bg-pink-500/10', text: 'text-pink-400', border: 'hover:border-pink-500/30' },
    yellow: { bg: 'bg-yellow-500/10', text: 'text-yellow-400', border: 'hover:border-yellow-500/30' },
  };

  // Recent Uploads mock datasets
  const recentUploads = [
    {
      category: 'Publication',
      title: 'Optimal Resource Provisioning in IoT-Edge-Cloud Paradigms',
      department: 'Computer Science & Engineering',
      uploadedBy: 'Dr. Priya Sharma',
      date: 'Aug 01, 2026',
    },
    {
      category: 'Patent',
      title: 'Smart IoT-based Irrigation System for Semi-Arid Regions',
      department: 'Electronics & Communication',
      uploadedBy: 'Dr. Ramesh Kumar',
      date: 'Jul 31, 2026',
    },
    {
      category: 'Funded Project',
      title: 'DST-SERB Grant: Synthesis of Graphene Oxide Nanocomposites',
      department: 'Biotechnology',
      uploadedBy: 'Dr. Priyan Bose',
      date: 'Jul 29, 2026',
    },
    {
      category: 'Book Chapter',
      title: 'Blockchain Architectures for Securing Smart Grid Frameworks',
      department: 'Electrical & Electronics',
      uploadedBy: 'Dr. Suresh Nair',
      date: 'Jul 28, 2026',
    },
    {
      category: 'Conference',
      title: 'Grid Resilience Under Extreme Fault Scenarios',
      department: 'Mechanical Engineering',
      uploadedBy: 'Dr. Amit Patel',
      date: 'Jul 25, 2026',
    },
  ];

  // Category badge colors mapping
  const badgeColors = {
    'Publication': 'bg-indigo-500/15 text-indigo-400 border-indigo-500/25',
    'Conference': 'bg-purple-500/15 text-purple-400 border-purple-500/25',
    'Book Chapter': 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25',
    'Patent': 'bg-amber-500/15 text-amber-400 border-amber-500/25',
    'Funded Project': 'bg-cyan-500/15 text-cyan-400 border-cyan-500/25',
  };

  return (
    <MainLayout>
      
      {/* Welcome Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-display font-bold text-white tracking-wide">
            Welcome back, {user?.name || 'Researcher'}!
          </h1>
          <p className="text-xs md:text-sm text-slate-400 mt-1">
            Academic overview for your department. Complete reports and sync indicators.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 bg-slate-900/60 border border-slate-800 rounded-xl text-xs font-semibold text-slate-400 shadow-md">
            📅 {getFormattedDate()}
          </div>
          <Link
            to="/upload"
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs rounded-xl transition-all duration-200 cursor-pointer shadow-lg shadow-indigo-600/10 active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Upload Research</span>
          </Link>
        </div>
      </div>

      {/* Grid of 9 Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {statCards.map((card, idx) => {
          const Icon = card.icon;
          const style = colors[card.color];
          
          return (
            <Link
              key={idx}
              to={card.route}
              className={`glass-card p-6 rounded-2xl flex flex-col justify-between h-40 border border-slate-800/60 hover:scale-[1.015] ${style.border}`}
            >
              <div className="flex items-start justify-between">
                <div className={`p-2.5 rounded-xl bg-slate-900/80 border border-slate-800/80 ${style.text}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-[10px] text-slate-500 group-hover:text-indigo-400 flex items-center gap-0.5">
                  View module <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
              
              <div className="mt-4">
                <span className="text-3xl font-display font-bold text-slate-100">{card.count}</span>
                <p className="text-xs font-medium text-slate-400 mt-1 tracking-wide">{card.title}</p>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Recent Uploads Table Section */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800/80 space-y-4">
        
        {/* Table Title Header */}
        <div className="flex items-center justify-between border-b border-slate-800/60 pb-3 flex-shrink-0">
          <div>
            <h3 className="text-sm font-semibold font-display text-slate-200">Recent Uploads Log</h3>
            <p className="text-[10px] text-slate-500 mt-0.5">Summary of entries across departments within past 30 days</p>
          </div>
          <Link 
            to="/publications"
            className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1 cursor-pointer transition-colors"
          >
            <span>Browse repository</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Responsive Table Wrapper */}
        <div className="overflow-x-auto rounded-xl border border-slate-800/40">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-900/60 border-b border-slate-800/40 text-slate-400 text-[10px] font-semibold uppercase tracking-wider">
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Title</th>
                <th className="py-3 px-4">Department</th>
                <th className="py-3 px-4">Uploaded By</th>
                <th className="py-3 px-4 text-right">Upload Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/40 text-xs text-slate-300">
              {recentUploads.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-800/10 transition-colors">
                  <td className="py-3.5 px-4">
                    <span className={`inline-flex px-2 py-0.5 text-[9px] font-semibold rounded border ${
                      badgeColors[row.category] || 'bg-slate-800 text-slate-400 border-slate-700'
                    }`}>
                      {row.category}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-medium text-slate-200 max-w-sm truncate" title={row.title}>
                    {row.title}
                  </td>
                  <td className="py-3.5 px-4 text-slate-400 truncate max-w-xs">{row.department}</td>
                  <td className="py-3.5 px-4 text-slate-400">{row.uploadedBy}</td>
                  <td className="py-3.5 px-4 text-right text-slate-500 font-medium">{row.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </MainLayout>
  );
};

export default Dashboard;
