import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { setAuth } from '../services/storage';
import { LayoutDashboard, LogOut, Package, Plus } from 'lucide-react';

interface AdminLayoutProps {
  children: React.ReactNode;
  title: string;
  action?: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ children, title, action }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    setAuth(false);
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row font-sans">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-slate-900 text-white flex-shrink-0">
        <div className="p-6">
          <Link to="/" className="text-xl font-bold tracking-tight block mb-8">Lumina Admin</Link>
          <nav className="space-y-2">
            <Link to="/admin" className="flex items-center gap-3 px-3 py-2 rounded-lg bg-slate-800 text-white">
              <Package size={18} /> Produk
            </Link>
            <Link to="/admin/new" className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors">
              <Plus size={18} /> Tambah Produk
            </Link>
          </nav>
        </div>
        <div className="p-6 mt-auto border-t border-slate-800">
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
        <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
          <h1 className="text-xl font-bold text-slate-800">{title}</h1>
          <div>{action}</div>
        </header>
        <div className="p-6 md:p-8">
          {children}
        </div>
      </main>
    </div>
  );
};