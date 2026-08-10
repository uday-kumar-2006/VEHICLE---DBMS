import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Car, Users, Calendar, Wrench, UserCog, LayoutDashboard } from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Vehicles', path: '/vehicles', icon: Car },
    { name: 'Customers', path: '/customers', icon: Users },
    { name: 'Appointments', path: '/appointments', icon: Calendar },
    { name: 'Services', path: '/services', icon: Wrench },
    { name: 'Technicians', path: '/technicians', icon: UserCog },
  ];

  return (
    <div className="w-64 bg-indigo-900 text-white flex flex-col">
      <div className="p-6">
        <h1 className="text-2xl font-bold tracking-wider">VDMS</h1>
        <p className="text-indigo-200 text-sm mt-1">Vehicle Database</p>
      </div>
      <nav className="flex-1 px-4 space-y-2 mt-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-indigo-800 text-white' : 'text-indigo-100 hover:bg-indigo-800 hover:text-white'}`}
            >
              <Icon size={20} />
              <span className="font-medium">{item.name}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

export default Sidebar;
