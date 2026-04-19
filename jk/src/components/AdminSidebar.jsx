// AdminSidebar.jsx
import React from 'react';
import { NavLink } from "react-router-dom";
import { 
  LayoutDashboard, 
  MessageSquare, 
  Users, 
  Settings,
  HelpCircle,
  LogOut,
  BarChart3
} from 'lucide-react';

export default function AdminSidebar() {
  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 text-sm font-medium ${
      isActive
        ? "bg-blue-600 text-white shadow-lg shadow-blue-500/25"
        : "text-slate-400 hover:text-white hover:bg-slate-800"
    }`;

  return (
    <aside className="fixed left-0 top-0 h-screen w-72 bg-slate-950 border-r border-slate-800 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
            <BarChart3 className="w-7 h-7 text-white" />
          </div>
          {/* <div>
            <h1 className="text-xl font-bold text-white tracking-tight">NEXUS</h1>
            <p className="text-xs text-slate-500 font-medium">Admin Dashboard</p>
          </div> */}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-6 overflow-y-auto">
        <div>
          <p className="px-4 text-xs font-semibold text-slate-600 uppercase tracking-wider mb-3">Main Menu</p>
          <div className="space-y-1">
            <NavLink to="/admin" end className={linkClass}>
              <LayoutDashboard className="w-5 h-5" />
              Dashboard
            </NavLink>

            <NavLink to="/admin/messages" className={linkClass}>
              <MessageSquare className="w-5 h-5" />
              Messages
              <span className="ml-auto bg-rose-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">3</span>
            </NavLink>

            <NavLink to="/admin/visitors" className={linkClass}>
              <Users className="w-5 h-5" />
              Visitors
            </NavLink>
          </div>
        </div>

        <div>
          <p className="px-4 text-xs font-semibold text-slate-600 uppercase tracking-wider mb-3">System</p>
          <div className="space-y-1">
            <NavLink to="/admin/analytics" className={linkClass}>
              <BarChart3 className="w-5 h-5" />
              Analytics
            </NavLink>
            <NavLink to="/admin/settings" className={linkClass}>
              <Settings className="w-5 h-5" />
              Settings
            </NavLink>
            <NavLink to="/admin/help" className={linkClass}>
              <HelpCircle className="w-5 h-5" />
              Help Center
            </NavLink>
          </div>
        </div>

        {/* System Status Card */}
        <div className="mt-auto p-4 bg-slate-900/50 rounded-xl border border-slate-800">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-slate-300">Server Status</span>
            <span className="flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Online
            </span>
          </div>
          <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden mb-2">
            <div className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 w-[92%] rounded-full"></div>
          </div>
          <div className="flex justify-between text-xs text-slate-500">
            <span>Load: 42%</span>
            <span>24ms</span>
          </div>
        </div>
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-slate-800">
        <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900 border border-slate-800">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold text-lg">
            A
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-white truncate">Admin User</p>
            <p className="text-xs text-slate-500 truncate">admin@nexus.com</p>
          </div>
          <button className="p-2 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-all">
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}