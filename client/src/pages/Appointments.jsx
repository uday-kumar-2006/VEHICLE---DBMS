import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Plus, Edit2, Trash2, Search, X } from 'lucide-react';

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({
    customer: '', vehicle: '', appointmentDate: '', appointmentTime: '', serviceType: '', description: '', status: 'Pending'
  });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [appRes, custRes, vehRes] = await Promise.all([
        api.get('/appointments'),
        api.get('/customers'),
        api.get('/vehicles')
      ]);
      setAppointments(appRes.data);
      setCustomers(custRes.data);
      setVehicles(vehRes.data);
    } catch (err) {
      setError('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      if (editId) {
        await api.put(`/appointments/${editId}`, formData);
        setSuccess('Appointment updated successfully!');
      } else {
        await api.post('/appointments', formData);
        setSuccess('Appointment added successfully!');
      }
      setShowForm(false);
      setEditId(null);
      setFormData({ customer: '', vehicle: '', appointmentDate: '', appointmentTime: '', serviceType: '', description: '', status: 'Pending' });
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || 'Error saving appointment');
    }
  };

  const handleEdit = (appointment) => {
    setFormData({
      ...appointment,
      customer: appointment.customer?._id || '',
      vehicle: appointment.vehicle?._id || '',
      appointmentDate: appointment.appointmentDate ? appointment.appointmentDate.split('T')[0] : ''
    });
    setEditId(appointment._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this appointment?')) {
      try {
        await api.delete(`/appointments/${id}`);
        setSuccess('Appointment deleted successfully!');
        fetchData();
      } catch (err) {
        setError('Failed to delete appointment');
      }
    }
  };

  const filteredAppointments = appointments.filter(a => 
    a.customer?.customerName?.toLowerCase().includes(search.toLowerCase()) ||
    a.vehicle?.registrationNumber?.toLowerCase().includes(search.toLowerCase()) ||
    a.serviceType?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Appointments</h2>
        {!showForm && (
          <button onClick={() => { setShowForm(true); setEditId(null); setFormData({ customer: '', vehicle: '', appointmentDate: '', appointmentTime: '', serviceType: '', description: '', status: 'Pending' }); }} className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-indigo-700">
            <Plus size={20} />
            <span>Add Appointment</span>
          </button>
        )}
      </div>

      {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}
      {success && <div className="bg-green-100 text-green-700 p-3 rounded mb-4">{success}</div>}

      {showForm ? (
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">{editId ? 'Edit Appointment' : 'Add New Appointment'}</h3>
            <button onClick={() => setShowForm(false)} className="text-gray-500 hover:text-gray-700"><X size={24} /></button>
          </div>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div><label className="block text-sm text-gray-600 mb-1">Customer *</label>
              <select required name="customer" value={formData.customer} onChange={handleInputChange} className="w-full border p-2 rounded focus:ring focus:ring-indigo-200">
                <option value="">Select Customer</option>
                {customers.map(c => <option key={c._id} value={c._id}>{c.customerName}</option>)}
              </select>
            </div>
            <div><label className="block text-sm text-gray-600 mb-1">Vehicle *</label>
              <select required name="vehicle" value={formData.vehicle} onChange={handleInputChange} className="w-full border p-2 rounded focus:ring focus:ring-indigo-200">
                <option value="">Select Vehicle</option>
                {vehicles.map(v => <option key={v._id} value={v._id}>{v.registrationNumber} ({v.model})</option>)}
              </select>
            </div>
            <div><label className="block text-sm text-gray-600 mb-1">Date *</label><input required type="date" name="appointmentDate" value={formData.appointmentDate} onChange={handleInputChange} className="w-full border p-2 rounded focus:ring focus:ring-indigo-200" /></div>
            <div><label className="block text-sm text-gray-600 mb-1">Time *</label><input required type="time" name="appointmentTime" value={formData.appointmentTime} onChange={handleInputChange} className="w-full border p-2 rounded focus:ring focus:ring-indigo-200" /></div>
            <div><label className="block text-sm text-gray-600 mb-1">Service Type *</label><input required name="serviceType" value={formData.serviceType} onChange={handleInputChange} className="w-full border p-2 rounded focus:ring focus:ring-indigo-200" /></div>
            <div><label className="block text-sm text-gray-600 mb-1">Status</label>
              <select name="status" value={formData.status} onChange={handleInputChange} className="w-full border p-2 rounded focus:ring focus:ring-indigo-200">
                <option value="Pending">Pending</option><option value="Confirmed">Confirmed</option><option value="Completed">Completed</option><option value="Cancelled">Cancelled</option>
              </select>
            </div>
            <div className="md:col-span-2"><label className="block text-sm text-gray-600 mb-1">Description</label><textarea name="description" value={formData.description} onChange={handleInputChange} className="w-full border p-2 rounded focus:ring focus:ring-indigo-200" rows="3"></textarea></div>
            
            <div className="md:col-span-2 flex justify-end mt-4">
              <button type="submit" className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700">Save Appointment</button>
            </div>
          </form>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-4 border-b flex justify-between items-center">
            <div className="relative w-64">
              <input type="text" placeholder="Search appointments..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring focus:ring-indigo-200" />
              <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
            </div>
          </div>
          {loading ? (
            <div className="p-8 text-center text-gray-500">Loading appointments...</div>
          ) : filteredAppointments.length === 0 ? (
            <div className="p-8 text-center text-gray-500">No appointments found. {appointments.length > 0 && search ? 'Try a different search term.' : 'Add your first appointment!'}</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 text-gray-600 text-sm">
                    <th className="p-4 border-b font-medium">Date & Time</th>
                    <th className="p-4 border-b font-medium">Customer</th>
                    <th className="p-4 border-b font-medium">Vehicle</th>
                    <th className="p-4 border-b font-medium">Service</th>
                    <th className="p-4 border-b font-medium">Status</th>
                    <th className="p-4 border-b font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAppointments.map((appointment) => (
                    <tr key={appointment._id} className="hover:bg-gray-50 border-b last:border-0 text-sm">
                      <td className="p-4 font-medium text-gray-800">
                        {new Date(appointment.appointmentDate).toLocaleDateString()} <br/>
                        <span className="text-gray-500 text-xs">{appointment.appointmentTime}</span>
                      </td>
                      <td className="p-4">{appointment.customer?.customerName || 'N/A'}</td>
                      <td className="p-4">{appointment.vehicle?.registrationNumber || 'N/A'}</td>
                      <td className="p-4">{appointment.serviceType}</td>
                      <td className="p-4">
                        <span className={`px-2 py-1 rounded text-xs ${
                          appointment.status === 'Completed' ? 'bg-green-100 text-green-800' :
                          appointment.status === 'Cancelled' ? 'bg-red-100 text-red-800' :
                          appointment.status === 'Confirmed' ? 'bg-blue-100 text-blue-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {appointment.status}
                        </span>
                      </td>
                      <td className="p-4 flex justify-end space-x-2">
                        <button onClick={() => handleEdit(appointment)} className="text-blue-600 hover:text-blue-800 p-1"><Edit2 size={18} /></button>
                        <button onClick={() => handleDelete(appointment._id)} className="text-red-600 hover:text-red-800 p-1"><Trash2 size={18} /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Appointments;
