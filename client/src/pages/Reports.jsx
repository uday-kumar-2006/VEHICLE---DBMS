import React, { useEffect, useState } from 'react';
import { BarChart3, RefreshCw, TrendingUp } from 'lucide-react';
import api from '../services/api';

const Reports = () => {
  const [data, setData] = useState({ vehicles: 0, customers: 0, appointments: 0, services: 0, technicians: 0 });
  const [loading, setLoading] = useState(true);
  const load = async () => {
    setLoading(true);
    try {
      const [vehicles, customers, appointments, services, technicians] = await Promise.all([
        api.get('/vehicles'), api.get('/customers'), api.get('/appointments'), api.get('/services'), api.get('/technicians')
      ]);
      setData({ vehicles: vehicles.data.length, customers: customers.data.length, appointments: appointments.data.length, services: services.data.length, technicians: technicians.data.length });
    } finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);
  const cards = [['Vehicles', data.vehicles], ['Customers', data.customers], ['Appointments', data.appointments], ['Services', data.services], ['Technicians', data.technicians]];
  const max = Math.max(...cards.map(([, value]) => value), 1);

  return <section className="mx-auto max-w-7xl space-y-6">
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div><p className="text-sm font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">Analytics</p><h1 className="mt-1 text-3xl font-black text-slate-900 dark:text-white">Workshop Reports</h1><p className="mt-1 text-slate-500 dark:text-slate-400">Live operational snapshot from your MongoDB collections.</p></div>
      <button onClick={load} className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 font-semibold text-white shadow-lg shadow-indigo-600/20 hover:bg-indigo-700"><RefreshCw size={17} className={loading ? 'animate-spin' : ''} /> Refresh</button>
    </div>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{cards.map(([label, value]) => <div key={label} className="glass-card rounded-2xl p-5"><p className="text-sm text-slate-500 dark:text-slate-400">{label}</p><p className="mt-2 text-3xl font-black text-slate-900 dark:text-white">{loading ? '—' : value}</p></div>)}</div>
    <div className="glass-card rounded-2xl p-6">
      <div className="mb-6 flex items-center gap-3"><div className="rounded-xl bg-indigo-100 p-3 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300"><BarChart3 size={22} /></div><div><h2 className="font-bold text-slate-900 dark:text-white">Records by module</h2><p className="text-sm text-slate-500 dark:text-slate-400">Compare the current size of each collection.</p></div></div>
      <div className="space-y-5">{cards.map(([label, value]) => <div key={label}><div className="mb-2 flex justify-between text-sm"><span className="font-medium text-slate-700 dark:text-slate-300">{label}</span><span className="font-bold text-slate-900 dark:text-white">{value}</span></div><div className="h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"><div className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 transition-all duration-700" style={{ width: `${(value / max) * 100}%` }} /></div></div>)}</div>
    </div>
    <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-900 dark:border-emerald-900/50 dark:bg-emerald-950/30 dark:text-emerald-200"><div className="flex gap-3"><TrendingUp className="mt-0.5 shrink-0" size={20} /><p className="text-sm"><strong>Next reporting upgrade:</strong> connect completed-service and billing records to calculate revenue, service completion rates, technician utilization and monthly trends.</p></div></div>
  </section>;
};
export default Reports;
