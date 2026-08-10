import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Plus, Edit2, Trash2, Search, X } from 'lucide-react';

const Technicians = () => {
  const [technicians, setTechnicians] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({
    technicianName: '', phone: '', email: '', specialization: '', experience: '', availability: true
  });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchTechnicians();
  }, []);

  const fetchTechnicians = async () => {
    try {
      const res = await api.get('/technicians');
      setTechnicians(res.data);
    } catch (err) {
      setError('Failed to fetch technicians');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      if (editId) {
        await api.put(`/technicians/${editId}`, formData);
        setSuccess('Technician updated successfully!');
      } else {
        await api.post('/technicians', formData);
        setSuccess('Technician added successfully!');
      }
      setShowForm(false);
      setEditId(null);
      setFormData({ technicianName: '', phone: '', email: '', specialization: '', experience: '', availability: true });
      fetchTechnicians();
    } catch (err) {
      setError(err.response?.data?.message || 'Error saving technician');
    }
  };

  const handleEdit = (technician) => {
    setFormData(technician);
    setEditId(technician._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this technician?')) {
      try {
        await api.delete(`/technicians/${id}`);
        setSuccess('Technician deleted successfully!');
        fetchTechnicians();
      } catch (err) {
        setError('Failed to delete technician');
      }
    }
  };

  const filteredTechnicians = technicians.filter(t => 
    t.technicianName.toLowerCase().includes(search.toLowerCase()) ||
    t.specialization?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Technicians</h2>
        {!showForm && (
          <button onClick={() => { setShowForm(true); setEditId(null); setFormData({ technicianName: '', phone: '', email: '', specialization: '', experience: '', availability: true }); }} className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-indigo-700">
            <Plus size={20} />
            <span>Add Technician</span>
          </button>
        )}
      </div>

      {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}
      {success && <div className="bg-green-100 text-green-700 p-3 rounded mb-4">{success}</div>}

      {showForm ? (
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">{editId ? 'Edit Technician' : 'Add New Technician'}</h3>
            <button onClick={() => setShowForm(false)} className="text-gray-500 hover:text-gray-700"><X size={24} /></button>
          </div>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div><label className="block text-sm text-gray-600 mb-1">Full Name *</label><input required name="technicianName" value={formData.technicianName} onChange={handleInputChange} className="w-full border p-2 rounded focus:ring focus:ring-indigo-200" /></div>
            <div><label className="block text-sm text-gray-600 mb-1">Phone *</label><input required type="tel" name="phone" value={formData.phone} onChange={handleInputChange} className="w-full border p-2 rounded focus:ring focus:ring-indigo-200" /></div>
            <div><label className="block text-sm text-gray-600 mb-1">Email *</label><input required type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full border p-2 rounded focus:ring focus:ring-indigo-200" /></div>
            <div><label className="block text-sm text-gray-600 mb-1">Specialization</label><input name="specialization" value={formData.specialization} onChange={handleInputChange} className="w-full border p-2 rounded focus:ring focus:ring-indigo-200" /></div>
            <div><label className="block text-sm text-gray-600 mb-1">Experience (Years)</label><input type="number" name="experience" value={formData.experience} onChange={handleInputChange} className="w-full border p-2 rounded focus:ring focus:ring-indigo-200" /></div>
            <div className="flex items-center mt-6">
              <input type="checkbox" name="availability" checked={formData.availability} onChange={handleInputChange} className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded" />
              <label className="ml-2 block text-sm text-gray-900">Currently Available</label>
            </div>
            
            <div className="md:col-span-2 flex justify-end mt-4">
              <button type="submit" className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700">Save Technician</button>
            </div>
          </form>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-4 border-b flex justify-between items-center">
            <div className="relative w-64">
              <input type="text" placeholder="Search technicians..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring focus:ring-indigo-200" />
              <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
            </div>
          </div>
          {loading ? (
            <div className="p-8 text-center text-gray-500">Loading technicians...</div>
          ) : filteredTechnicians.length === 0 ? (
            <div className="p-8 text-center text-gray-500">No technicians found. {technicians.length > 0 && search ? 'Try a different search term.' : 'Add your first technician!'}</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 text-gray-600 text-sm">
                    <th className="p-4 border-b font-medium">Name</th>
                    <th className="p-4 border-b font-medium">Contact</th>
                    <th className="p-4 border-b font-medium">Specialization</th>
                    <th className="p-4 border-b font-medium">Status</th>
                    <th className="p-4 border-b font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTechnicians.map((technician) => (
                    <tr key={technician._id} className="hover:bg-gray-50 border-b last:border-0 text-sm">
                      <td className="p-4 font-medium text-gray-800">{technician.technicianName}</td>
                      <td className="p-4">
                        <div>{technician.phone}</div>
                        <div className="text-gray-500 text-xs">{technician.email}</div>
                      </td>
                      <td className="p-4 text-gray-600">{technician.specialization || 'N/A'}</td>
                      <td className="p-4">
                        <span className={`px-2 py-1 rounded text-xs ${technician.availability ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                          {technician.availability ? 'Available' : 'Busy'}
                        </span>
                      </td>
                      <td className="p-4 flex justify-end space-x-2">
                        <button onClick={() => handleEdit(technician)} className="text-blue-600 hover:text-blue-800 p-1"><Edit2 size={18} /></button>
                        <button onClick={() => handleDelete(technician._id)} className="text-red-600 hover:text-red-800 p-1"><Trash2 size={18} /></button>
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

export default Technicians;
