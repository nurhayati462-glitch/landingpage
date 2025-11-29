import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { setAuth } from '../services/storage';
import { LayoutDashboard, LogOut, Package, Plus } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

interface AdminLayoutProps {
  children: React.ReactNode;
  title: string;
  action?: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ children, title, action }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    setAuth(false);
    navigate('/akses');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col md:flex-row font-sans transition-colors duration-300">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-slate-900 dark:bg-black text-white flex-shrink-0">
        <div className="p-6">
          <Link to="/" className="text-xl font-bold tracking-tight block mb-8">Lumina Admin</Link>
          <nav className="space-y-2">
            <Link to="/admin" className="flex items-center gap-3 px-3 py-2 rounded-lg bg-slate-800 dark:bg-slate-900 text-white">
              <Package size={18} /> Produk
            </Link>
            <Link to="/admin/new" className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 dark:hover:bg-slate-900 transition-colors">
              <Plus size={18} /> Tambah Produk
            </Link>
          </nav>
        </div>
        <div className="p-6 mt-auto border-t border-slate-800 dark:border-slate-900">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors text-sm w-full"
          >
            <LogOut size={16} /> Keluar
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 py-4 flex items-center justify-between sticky top-0 z-10 transition-colors">
          <h1 className="text-xl font-bold text-slate-800 dark:text-white">{title}</h1>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            {action}
          </div>
        </header>
        <div className="p-6 md:p-8">
          {children}
        </div>
      </main>
    </div>
  );
};