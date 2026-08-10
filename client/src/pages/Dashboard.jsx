import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Car, Users, Calendar, Wrench, UserCog } from 'lucide-react';

const StatCard = ({ title, count, icon: Icon, color }) => (
  <div className="bg-white rounded-xl shadow-sm p-6 flex items-center space-x-4 border border-gray-100">
    <div className={`p-4 rounded-full ${color}`}>
      <Icon size={24} />
    </div>
    <div>
      <p className="text-sm text-gray-500 font-medium">{title}</p>
      <h3 className="text-2xl font-bold text-gray-800">{count}</h3>
    </div>
  </div>
);

const Dashboard = () => {
  const [stats, setStats] = useState({
    vehicles: 0,
    customers: 0,
    appointments: 0,
    services: 0,
    technicians: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [vehRes, custRes, appRes, servRes, techRes] = await Promise.all([
          api.get('/vehicles'),
          api.get('/customers'),
          api.get('/appointments'),
          api.get('/services'),
          api.get('/technicians'),
        ]);

        setStats({
          vehicles: vehRes.data.length,
          customers: custRes.data.length,
          appointments: appRes.data.length,
          services: servRes.data.length,
          technicians: techRes.data.length,
        });
      } catch (err) {
        setError('Failed to fetch dashboard statistics. Is the backend running?');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return <div className="flex justify-center items-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div></div>;
  }

  if (error) {
    return <div className="bg-red-50 text-red-600 p-4 rounded-lg">{error}</div>;
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Dashboard Overview</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        <StatCard title="Total Vehicles" count={stats.vehicles} icon={Car} color="bg-blue-100 text-blue-600" />
        <StatCard title="Total Customers" count={stats.customers} icon={Users} color="bg-green-100 text-green-600" />
        <StatCard title="Total Appointments" count={stats.appointments} icon={Calendar} color="bg-purple-100 text-purple-600" />
        <StatCard title="Total Services" count={stats.services} icon={Wrench} color="bg-yellow-100 text-yellow-600" />
        <StatCard title="Total Technicians" count={stats.technicians} icon={UserCog} color="bg-pink-100 text-pink-600" />
      </div>

      <div className="mt-8 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Welcome to VDMS</h3>
        <p className="text-gray-600">
          The system currently has {stats.vehicles === 0 ? 'no vehicles' : `${stats.vehicles} vehicles`} and {stats.customers === 0 ? 'no customers' : `${stats.customers} customers`}. 
          Use the sidebar to navigate and manage your vehicle database.
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
