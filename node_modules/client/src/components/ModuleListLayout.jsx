import React from 'react';
import { Link } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout.jsx';
import { 
  Plus, 
  FileSpreadsheet, 
  Search, 
  SlidersHorizontal, 
  Download,
  FolderOpen,
  ArrowLeft
} from 'lucide-react';
import { toast } from 'react-hot-toast';

const ModuleListLayout = ({ 
  name, 
  columns = [], 
  description = '' 
}) => {
  
  // Handler placeholder for Add New Record action trigger
  const handleAddNewRecord = () => {
    toast.success(`Opening 'Add New ${name}' Form configuration... (Ready to bind in next prompt)`, {
      style: {
        background: '#1e293b',
        color: '#f8fafc',
        border: '1px solid rgba(255, 255, 255, 0.08)'
      },
      iconTheme: {
        primary: '#6366f1',
        secondary: '#fff',
      },
    });
  };

  // Handler placeholder for Excel import action trigger
  const handleImportExcel = () => {
    toast.error(`Spreadsheet parsing for ${name} is disabled during setup phase.`, {
      style: {
        background: '#1e293b',
        color: '#f8fafc',
        border: '1px solid rgba(255, 255, 255, 0.08)'
      }
    });
  };

  return (
    <MainLayout>
      {/* Page Header Area */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        
        {/* Title & Breadcrumbs */}
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs text-slate-500 font-sans">
            <Link to="/" className="hover:text-indigo-400 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-slate-300 font-medium">{name}</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-display font-bold text-white tracking-wide mt-1">
            {name}
          </h1>
          {description && (
            <p className="text-xs text-slate-400">{description}</p>
          )}
        </div>

        {/* Global Action Controls (Top Right) */}
        <div className="flex items-center gap-3">
          
          {/* Import spreadsheet template action */}
          <button
            onClick={handleImportExcel}
            className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900/60 hover:bg-slate-800 border border-slate-800 rounded-xl text-xs font-semibold text-slate-400 hover:text-slate-200 transition-all duration-200 cursor-pointer shadow-md"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
            <span>Import Excel / CSV</span>
          </button>

          {/* Add item action */}
          <button
            onClick={handleAddNewRecord}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs rounded-xl transition-all duration-200 cursor-pointer shadow-lg shadow-indigo-600/10 active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Record</span>
          </button>
        </div>
      </div>

      {/* Database logs filtration wrapper card */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800/80 space-y-6">
        
        {/* Table Toolbar controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          
          {/* Internal search filter (UI only) */}
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-slate-500" />
            <input 
              type="text" 
              placeholder={`Search ${name.toLowerCase()}...`}
              className="w-full bg-slate-900/60 hover:bg-slate-900 focus:bg-[#070a13] border border-slate-800 focus:border-indigo-500/50 rounded-xl py-2 pl-10 pr-4 text-xs text-slate-200 placeholder-slate-600 outline-none transition-all duration-200"
            />
          </div>

          {/* Filter & Export actions */}
          <div className="flex items-center gap-3">
            <button className="inline-flex items-center gap-2 px-3 py-2 bg-slate-900/60 hover:bg-slate-800 border border-slate-800 rounded-xl text-xs font-semibold text-slate-400 hover:text-slate-200 transition-all duration-200 cursor-pointer">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filter</span>
            </button>
            
            <button 
              disabled 
              title="Export lists (Disabled)"
              className="inline-flex items-center gap-2 px-3 py-2 bg-slate-900/20 border border-slate-800/40 rounded-xl text-xs font-semibold text-slate-600 cursor-not-allowed"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export</span>
            </button>
          </div>
        </div>

        {/* Empty Table Placeholder */}
        <div className="overflow-x-auto rounded-xl border border-slate-800/40">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-900/60 border-b border-slate-800/40 text-slate-400 text-[10px] font-semibold uppercase tracking-wider">
                {columns.map((col, idx) => (
                  <th key={idx} className="py-3 px-4">{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {/* Empty state view */}
              <tr>
                <td colSpan={columns.length} className="py-16 text-center">
                  <div className="flex flex-col items-center justify-center space-y-3">
                    <div className="p-3 bg-slate-900/60 text-slate-600 rounded-2xl border border-slate-800/60">
                      <FolderOpen className="w-8 h-8" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-slate-300">No records found</p>
                      <p className="text-[10px] text-slate-500 max-w-xs mx-auto leading-normal">
                        Click 'Add New Record' or 'Import Excel / CSV' to populate database tables for this module.
                      </p>
                    </div>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Navigation Return Button */}
      <div className="flex justify-start">
        <Link
          to="/upload"
          className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white font-medium text-xs rounded-xl transition-all duration-200 cursor-pointer shadow-md"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Upload Center</span>
        </Link>
      </div>
    </MainLayout>
  );
};

export default ModuleListLayout;
