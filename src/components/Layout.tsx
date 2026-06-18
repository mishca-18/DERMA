import React, { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Files,
  BarChart3,
  Activity,
  LogOut,
  Menu,
  X,
  FileText } from
'lucide-react';
import { useStore } from '../store/useStore';
export function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useStore();
  const handleLogout = () => {
    logout();
    navigate('/login');
  };
  const navigation = [
  {
    name: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard
  },
  {
    name: 'My Files',
    href: '/files',
    icon: Files
  },
  {
    name: 'Analytics',
    href: '/analytics',
    icon: BarChart3
  },
  {
    name: 'Activity Log',
    href: '/activity',
    icon: Activity
  }];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* Mobile Topbar */}
      <div className="md:hidden bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-2">
          <div className="bg-brand-900 p-1.5 rounded-lg">
            <FileText className="h-5 w-5 text-white" />
          </div>
          <span className="font-bold text-lg text-brand-900">DERMA</span>
        </div>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 text-slate-500">
          
          {sidebarOpen ?
          <X className="h-6 w-6" /> :

          <Menu className="h-6 w-6" />
          }
        </button>
      </div>

      {/* Sidebar */}
      <div
        className={`
        fixed inset-y-0 left-0 z-20 w-64 bg-white border-r border-slate-200 transform transition-transform duration-200 ease-in-out
        md:relative md:translate-x-0 flex flex-col
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        
        <div className="h-16 flex items-center px-6 border-b border-slate-100 hidden md:flex">
          <Link to="/dashboard" className="flex items-center gap-2">
            <div className="bg-brand-900 p-1.5 rounded-lg">
              <FileText className="h-6 w-6 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight text-brand-900">
              DERMA
            </span>
          </Link>
        </div>

        <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {navigation.map((item) => {
            const isActive =
            location.pathname === item.href ||
            location.pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`
                  flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
                  ${isActive ? 'bg-brand-50 text-brand-900' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}
                `}>
                
                <item.icon
                  className={`mr-3 h-5 w-5 ${isActive ? 'text-brand-600' : 'text-slate-400'}`} />
                
                {item.name}
              </Link>);

          })}
        </div>

        <div className="p-4 border-t border-slate-100">
          <div className="flex items-center px-3 py-2 mb-2">
            <div className="h-8 w-8 rounded-full bg-brand-100 flex items-center justify-center text-brand-700 font-bold text-sm">
              {user?.fullName?.charAt(0) || 'U'}
            </div>
            <div className="ml-3 overflow-hidden">
              <p className="text-sm font-medium text-slate-900 truncate">
                {user?.fullName}
              </p>
              <p className="text-xs text-slate-500 truncate">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex w-full items-center px-3 py-2 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors">
            
            <LogOut className="mr-3 h-5 w-5 text-red-500" />
            Log out
          </button>
        </div>
      </div>

      {/* Mobile overlay */}
      {sidebarOpen &&
      <div
        className="fixed inset-0 bg-slate-900/50 z-10 md:hidden"
        onClick={() => setSidebarOpen(false)} />

      }

      {/* Main content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Desktop Topbar */}
        <header className="hidden md:flex h-16 bg-white border-b border-slate-200 items-center justify-between px-8 sticky top-0 z-10">
          <h1 className="text-lg font-semibold text-slate-800 capitalize">
            {location.pathname.split('/')[1] || 'Dashboard'}
          </h1>
          <div className="flex items-center gap-4">
            {/* Add global search or notifications here later if needed */}
          </div>
        </header>

        <div className="flex-1 overflow-auto p-4 md:p-8">
          <div className="max-w-6xl mx-auto">
            <Outlet />
          </div>
        </div>
      </main>
    </div>);

}