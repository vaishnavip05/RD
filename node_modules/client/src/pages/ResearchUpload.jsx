import React from 'react';
import { Link } from 'react-router-dom';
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
  Sparkles
} from 'lucide-react';

const ResearchUpload = () => {

  const uploadModules = [
    {
      title: 'Publications',
      description: 'Submit peer-reviewed journal articles, Scopus indexed papers, and conference publications.',
      icon: BookOpen,
      route: '/publications',
      color: 'indigo'
    },
    {
      title: 'Conferences',
      description: 'Log representations, keynote presentations, and papers published in meeting proceedings.',
      icon: Presentation,
      route: '/conferences',
      color: 'purple'
    },
    {
      title: 'Books / Book Chapters',
      description: 'Register books authored, edited volumes, or scholarly chapters in reference series.',
      icon: BookMarked,
      route: '/books',
      color: 'emerald'
    },
    {
      title: 'Patents',
      description: 'Record intellectual property coordinates for patents filed, published, or granted.',
      icon: FileBadge,
      route: '/patents',
      color: 'amber'
    },
    {
      title: 'Consultancy Projects',
      description: 'Register industrial consulting agreements, corporate contracts, and consulting revenues.',
      icon: Briefcase,
      route: '/consultancy',
      color: 'rose'
    },
    {
      title: 'Funded Projects',
      description: 'Manage details of sponsored research grants received from national or global agencies.',
      icon: Award,
      route: '/funded-projects',
      color: 'cyan'
    },
    {
      title: 'Research Scholars',
      description: 'Maintain listings of doctoral research scholars enrolled under departmental programs.',
      icon: GraduationCap,
      route: '/scholars',
      color: 'teal'
    },
    {
      title: 'Research Supervisors',
      description: 'Register department guide allocations, advisor vacancies, and supervisor status cards.',
      icon: UserCheck,
      route: '/supervisors',
      color: 'pink'
    },
    {
      title: 'Research Awards',
      description: 'Log institutional citations, prestigious fellowships, cash prizes, and faculty honors.',
      icon: Trophy,
      route: '/awards',
      color: 'yellow'
    }
  ];

  // Accent color mappings for icons and cards
  const accentColors = {
    indigo: 'text-indigo-400 border-indigo-500/20 bg-indigo-500/10 hover:border-indigo-500/35',
    purple: 'text-purple-400 border-purple-500/20 bg-purple-500/10 hover:border-purple-500/35',
    emerald: 'text-emerald-400 border-emerald-500/20 bg-emerald-500/10 hover:border-emerald-500/35',
    amber: 'text-amber-400 border-amber-500/20 bg-amber-500/10 hover:border-amber-500/35',
    rose: 'text-rose-400 border-rose-500/20 bg-rose-500/10 hover:border-rose-500/35',
    cyan: 'text-cyan-400 border-cyan-500/20 bg-cyan-500/10 hover:border-cyan-500/35',
    teal: 'text-teal-400 border-teal-500/20 bg-teal-500/10 hover:border-teal-500/35',
    pink: 'text-pink-400 border-pink-500/20 bg-pink-500/10 hover:border-pink-500/35',
    yellow: 'text-yellow-400 border-yellow-500/20 bg-yellow-500/10 hover:border-yellow-500/35',
  };

  return (
    <MainLayout>
      {/* Module Title Banner */}
      <div className="relative p-6 md:p-8 rounded-3xl overflow-hidden glass-panel border border-slate-800/80">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 via-purple-500/5 to-transparent"></div>
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-500/15 text-indigo-400 text-xs font-semibold rounded-full border border-indigo-500/25">
            <Sparkles className="w-3.5 h-3.5" /> Research Ingestion Hub
          </div>
          <h1 className="text-3xl md:text-4xl font-display font-bold tracking-tight text-white mt-2">
            Research Upload Center
          </h1>
          <p className="text-sm text-slate-400 max-w-xl">
            Select an academic category below to input details, upload supporting certificates, or import records directly from spreadsheet templates.
          </p>
        </div>
      </div>

      {/* Upload Modules Card Selection Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {uploadModules.map((item, idx) => {
          const Icon = item.icon;
          const styleClass = accentColors[item.color];
          
          return (
            <div 
              key={idx} 
              className={`glass-card p-6 rounded-2xl border border-slate-800/60 hover:scale-[1.015] flex flex-col justify-between h-56 transition-all duration-300`}
            >
              <div className="space-y-4">
                {/* Icon box */}
                <div className={`inline-flex p-2.5 rounded-xl border ${styleClass.split(' ').slice(0, 3).join(' ')}`}>
                  <Icon className="w-5 h-5" />
                </div>

                {/* Info Text */}
                <div className="space-y-1.5">
                  <h3 className="text-sm font-semibold text-slate-100 font-display tracking-wide">
                    {item.title}
                  </h3>
                  <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Navigate link button (Open Form) */}
              <div className="pt-4 flex justify-end">
                <Link
                  to={item.route}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 border rounded-xl text-xs font-semibold hover:bg-slate-800 transition-all duration-200 cursor-pointer shadow-md ${styleClass}`}
                >
                  <span>Open Form</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </MainLayout>
  );
};

export default ResearchUpload;
