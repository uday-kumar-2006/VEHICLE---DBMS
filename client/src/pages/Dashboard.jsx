import React, { useCallback, useEffect, useState } from 'react';
import api from '../services/api';
import { Activity, Calendar, Car, RefreshCw, Users, Wrench, UserCog, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const StatCard = ({ title, count, icon: Icon, tone }) => (
  <div className="glass-card group rounded-2xl p-5 transition-all hover:-translate-y-1 hover:shadow-xl">
    <div className="flex items-start justify-between"><div className={`rounded-xl p-3 ${tone}`}><Icon size={22} /></div><ArrowRight size={17} className="text-slate-300 transition-transform group-hover:translate-x-1 dark:text-slate-600" /></div>
    <p className="mt-5 text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p><p className="mt-1 text-3xl font-black text-slate-900 dark:text-white">{count}</p>
  </div>
);

const Dashboard = () => {
  const [stats, setStats] = useState({ vehicles: 0, customers: 0, appointments: 0, services: 0, technicians: 0 });
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchData = useCallback(async () => {
    setLoading(true); setError('');
    try {
      const [vehRes, custRes, appRes, servRes, techRes] = await Promise.all([api.get('/vehicles'), api.get('/customers'), api.get('/appointments'), api.get('/services'), api.get('/technicians')]);
      setStats({ vehicles: vehRes.data.length, customers: custRes.data.length, appointments: appRes.data.length, services: servRes.data.length, technicians: techRes.data.length });
      setAppointments([...appRes.data].sort((a, b) => new Date(b.date || b.createdAt || 0) - new Date(a.date || a.createdAt || 0)).slice(0, 5));
    } catch (err) { setError('Unable to load live dashboard data. Check that the backend and MongoDB are running.'); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);
  const cards = [
    ['Total Vehicles', stats.vehicles, Car, 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300'],
    ['Customers', stats.customers, Users, 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300'],
    ['Appointments', stats.appointments, Calendar, 'bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300'],
    ['Services', stats.services, Wrench, 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300'],
    ['Technicians', stats.technicians, UserCog, 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300'],
  ];

  return <section className="mx-auto max-w-7xl space-y-6">
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="text-sm font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">Overview</p><h1 className="mt-1 text-3xl font-black text-slate-900 dark:text-white">Workshop Dashboard</h1><p className="mt-1 text-slate-500 dark:text-slate-400">A live view of your vehicle service operations.</p></div><button onClick={fetchData} className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 font-semibold text-white shadow-lg shadow-indigo-600/20 hover:bg-indigo-700"><RefreshCw size={17} className={loading ? 'animate-spin' : ''}/> Refresh</button></div>
    {error && <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm font-medium text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/30 dark:text-rose-300">{error}</div>}
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">{cards.map(([title, count, Icon, tone]) => <StatCard key={title} title={title} count={loading ? '—' : count} icon={Icon} tone={tone} />)}</div>
    <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
      <div className="glass-card rounded-2xl p-6"><div className="mb-5 flex items-center justify-between"><div><h2 className="font-bold text-slate-900 dark:text-white">Recent appointments</h2><p className="text-sm text-slate-500 dark:text-slate-400">Latest service bookings</p></div><Link to="/appointments" className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400">View all</Link></div>{appointments.length === 0 ? <div className="rounded-xl bg-slate-50 p-8 text-center text-sm text-slate-500 dark:bg-slate-800/50 dark:text-slate-400">No appointments recorded yet.</div> : <div className="space-y-3">{appointments.map((item, index) => <div key={item._id || index} className="flex items-center justify-between rounded-xl border border-slate-100 p-4 dark:border-slate-800"><div className="flex min-w-0 items-center gap-3"><div className="rounded-lg bg-indigo-50 p-2 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-300"><Calendar size={17}/></div><div className="min-w-0"><p className="truncate text-sm font-semibold text-slate-800 dark:text-slate-200">{item.customerName || item.vehicleNumber || 'Service appointment'}</p><p className="text-xs text-slate-500 dark:text-slate-400">{item.date ? new Date(item.date).toLocaleDateString() : 'Date not set'}</p></div></div><span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">{item.status || 'Scheduled'}</span></div>)}</div>}</div>
      <div className="rounded-2xl bg-gradient-to-br from-indigo-700 to-cyan-600 p-6 text-white shadow-xl"><div className="mb-6 flex h-11 w-11 items-center justify-center rounded-xl bg-white/15"><Activity size={22}/></div><h2 className="text-xl font-bold">Keep the workshop moving</h2><p className="mt-2 text-sm leading-6 text-indigo-100">Use the new Reports page to compare collection sizes and identify the next data workflows to automate.</p><Link to="/reports" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-indigo-700 hover:bg-indigo-50">Open reports <ArrowRight size={16}/></Link></div>
    </div>
  </section>;
};
export default Dashboard;
