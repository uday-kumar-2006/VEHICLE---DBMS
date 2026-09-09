import React, { useEffect, useState } from 'react';
import { Bell, Menu, Moon, Sun, User } from 'lucide-react';

const Header = ({ onMenuClick = () => {} }) => {
  const [dark, setDark] = useState(() => localStorage.getItem('vdms-theme') === 'dark');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('vdms-theme', dark ? 'dark' : 'light');
  }, [dark]);

  return (
    <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between border-b border-slate-200 bg-white/90 px-4 shadow-sm backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/90 sm:px-6">
      <div className="flex items-center gap-3">
        <button onClick={onMenuClick} className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 lg:hidden" aria-label="Open navigation"><Menu size={22} /></button>
        <div>
          <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">WORKSHOP CONTROL CENTER</p>
          <h2 className="text-sm font-bold text-slate-900 dark:text-white sm:text-base">Vehicle Management Admin</h2>
        </div>
      </div>
      <div className="flex items-center gap-2 sm:gap-4">
        <button className="relative rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800" aria-label="Notifications">
          <Bell size={19} /><span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-rose-500" />
        </button>
        <button onClick={() => setDark(v => !v)} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800" aria-label="Toggle dark mode">
          {dark ? <Sun size={19} /> : <Moon size={19} />}
        </button>
        <div className="hidden h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-indigo-800 sm:flex dark:bg-indigo-900/60 dark:text-indigo-200"><User size={18} /></div>
      </div>
    </header>
  );
};

export default Header;
