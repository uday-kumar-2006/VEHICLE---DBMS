import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Car, Users, Calendar, Wrench, UserCog, LayoutDashboard, X, BarChart3 } from 'lucide-react';

const Sidebar = ({ open = false, onClose = () => {} }) => {
  const location = useLocation();
  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Vehicles', path: '/vehicles', icon: Car },
    { name: 'Customers', path: '/customers', icon: Users },
    { name: 'Appointments', path: '/appointments', icon: Calendar },
    { name: 'Services', path: '/services', icon: Wrench },
    { name: 'Technicians', path: '/technicians', icon: UserCog },
    { name: 'Reports', path: '/reports', icon: BarChart3 },
  ];

  return (
    <>
      {open && <button aria-label="Close navigation" onClick={onClose} className="fixed inset-0 z-30 bg-slate-950/50 lg:hidden" />}
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col bg-gradient-to-b from-indigo-950 via-indigo-900 to-slate-900 text-white shadow-2xl transition-transform duration-300 lg:static lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-6">
          <div>
            <h1 className="text-2xl font-black tracking-tight">VDMS</h1>
            <p className="mt-1 text-xs font-medium text-indigo-200">Vehicle Database & Service</p>
          </div>
          <button onClick={onClose} className="rounded-lg p-2 text-indigo-200 hover:bg-white/10 lg:hidden" aria-label="Close menu"><X size={20} /></button>
        </div>
        <nav className="flex-1 space-y-1 px-4 py-5">
          {navItems.map(({ name, path, icon: Icon }) => {
            const isActive = location.pathname === path || (path !== '/' && location.pathname.startsWith(path));
            return <Link key={name} to={path} onClick={onClose} className={`group flex items-center gap-3 rounded-xl px-4 py-3 transition-all ${isActive ? 'bg-white text-indigo-900 shadow-lg' : 'text-indigo-100 hover:bg-white/10 hover:translate-x-1'}`}>
              <Icon size={20} className={isActive ? 'text-indigo-700' : 'text-indigo-300'} />
              <span className="font-semibold">{name}</span>
            </Link>;
          })}
        </nav>
        <div className="m-4 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs text-indigo-200">
          <p className="font-semibold text-white">Vehicle Service Management</p>
          <p className="mt-1">Manage your workshop from one place.</p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
