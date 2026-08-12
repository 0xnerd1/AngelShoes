import React from 'react';
import { BarChart3, Box, ShoppingCart, Users, Settings, LogOut, LayoutDashboard, ArrowLeft, Layers } from 'lucide-react';

interface AdminSidebarProps {
  adminTab: string;
  setAdminTab: (tab: string) => void;
  onLogout: () => void;
  onBackToStore: () => void;
}

export default function AdminSidebar({
  adminTab,
  setAdminTab,
  onLogout,
  onBackToStore
}: AdminSidebarProps) {
  const menuItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'products', label: 'Manage Products', icon: Box },
    { id: 'orders', label: 'Manage Orders', icon: ShoppingCart },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'reports', label: 'Reports & Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  return (
    <div className="w-64 bg-slate-900 text-slate-100 flex flex-col justify-between h-full border-r border-slate-800">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-black shadow-md">
            <Layers className="w-5 h-5 stroke-[2.5]" />
          </div>
          <div>
            <h2 className="text-base font-extrabold font-sans text-white tracking-tight">Angel Admin</h2>
            <p className="text-[9px] uppercase tracking-widest text-sky-400 font-bold">Executive Portal</p>
          </div>
        </div>

        <nav className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setAdminTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                  adminTab === item.id
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="p-6 border-t border-slate-800 space-y-2">
        <button
          onClick={onBackToStore}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-3 bg-slate-800/80 text-slate-200 hover:bg-slate-800 rounded-xl text-[10px] font-bold uppercase tracking-wider cursor-pointer transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Store
        </button>

        <button
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-3 bg-red-950/60 text-red-300 hover:bg-red-900/80 rounded-xl text-[10px] font-bold uppercase tracking-wider cursor-pointer transition-colors border border-red-900/40"
        >
          <LogOut className="w-3.5 h-3.5" />
          Sign Out
        </button>
      </div>
    </div>
  );
}
