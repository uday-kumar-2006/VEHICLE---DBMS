import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Plus, Edit2, Trash2, Search, X } from 'lucide-react';

const Vehicles = () => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({
    vehicleNumber: '', registrationNumber: '', vehicleType: '', manufacturer: '', model: '', year: '', color: '', fuelType: '', ownerName: '', ownerPhone: ''
  });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchVehicles();
  }, []);

  const fetchVehicles = async () => {
    try {
      const res = await api.get('/vehicles');
      setVehicles(res.data);
    } catch (err) {
      setError('Failed to fetch vehicles');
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
        await api.put(`/vehicles/${editId}`, formData);
        setSuccess('Vehicle updated successfully!');
      } else {
        await api.post('/vehicles', formData);
        setSuccess('Vehicle added successfully!');
      }
      setShowForm(false);
      setEditId(null);
      setFormData({
        vehicleNumber: '', registrationNumber: '', vehicleType: '', manufacturer: '', model: '', year: '', color: '', fuelType: '', ownerName: '', ownerPhone: ''
      });
      fetchVehicles();
    } catch (err) {
      setError(err.response?.data?.message || 'Error saving vehicle');
    }
  };

  const handleEdit = (vehicle) => {
    setFormData(vehicle);
    setEditId(vehicle._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this vehicle?')) {
      try {
        await api.delete(`/vehicles/${id}`);
        setSuccess('Vehicle deleted successfully!');
        fetchVehicles();
      } catch (err) {
        setError('Failed to delete vehicle');
      }
    }
  };

  const filteredVehicles = vehicles.filter(v => 
    v.registrationNumber.toLowerCase().includes(search.toLowerCase()) ||
    v.vehicleNumber.toLowerCase().includes(search.toLowerCase()) ||
    v.ownerName.toLowerCase().includes(search.toLowerCase()) ||
    v.manufacturer.toLowerCase().includes(search.toLowerCase()) ||
    v.model.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Vehicles</h2>
        {!showForm && (
          <button onClick={() => { setShowForm(true); setEditId(null); setFormData({ vehicleNumber: '', registrationNumber: '', vehicleType: '', manufacturer: '', model: '', year: '', color: '', fuelType: '', ownerName: '', ownerPhone: '' }); }} className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-indigo-700">
            <Plus size={20} />
            <span>Add Vehicle</span>
          </button>
        )}
      </div>

      {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}
      {success && <div className="bg-green-100 text-green-700 p-3 rounded mb-4">{success}</div>}

      {showForm ? (
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">{editId ? 'Edit Vehicle' : 'Add New Vehicle'}</h3>
            <button onClick={() => setShowForm(false)} className="text-gray-500 hover:text-gray-700"><X size={24} /></button>
          </div>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div><label className="block text-sm text-gray-600 mb-1">Registration Number *</label><input required name="registrationNumber" value={formData.registrationNumber} onChange={handleInputChange} className="w-full border p-2 rounded focus:ring focus:ring-indigo-200" /></div>
            <div><label className="block text-sm text-gray-600 mb-1">Vehicle Number *</label><input required name="vehicleNumber" value={formData.vehicleNumber} onChange={handleInputChange} className="w-full border p-2 rounded focus:ring focus:ring-indigo-200" /></div>
            <div><label className="block text-sm text-gray-600 mb-1">Manufacturer *</label><input required name="manufacturer" value={formData.manufacturer} onChange={handleInputChange} className="w-full border p-2 rounded focus:ring focus:ring-indigo-200" /></div>
            <div><label className="block text-sm text-gray-600 mb-1">Model *</label><input required name="model" value={formData.model} onChange={handleInputChange} className="w-full border p-2 rounded focus:ring focus:ring-indigo-200" /></div>
            <div><label className="block text-sm text-gray-600 mb-1">Year *</label><input required type="number" name="year" value={formData.year} onChange={handleInputChange} className="w-full border p-2 rounded focus:ring focus:ring-indigo-200" /></div>
            <div><label className="block text-sm text-gray-600 mb-1">Color *</label><input required name="color" value={formData.color} onChange={handleInputChange} className="w-full border p-2 rounded focus:ring focus:ring-indigo-200" /></div>
            <div><label className="block text-sm text-gray-600 mb-1">Fuel Type *</label>
              <select required name="fuelType" value={formData.fuelType} onChange={handleInputChange} className="w-full border p-2 rounded focus:ring focus:ring-indigo-200">
                <option value="">Select...</option><option value="Petrol">Petrol</option><option value="Diesel">Diesel</option><option value="Electric">Electric</option><option value="Hybrid">Hybrid</option>
              </select>
            </div>
            <div><label className="block text-sm text-gray-600 mb-1">Vehicle Type *</label>
              <select required name="vehicleType" value={formData.vehicleType} onChange={handleInputChange} className="w-full border p-2 rounded focus:ring focus:ring-indigo-200">
                <option value="">Select...</option><option value="2-Wheeler">2-Wheeler</option><option value="4-Wheeler">4-Wheeler</option><option value="Commercial">Commercial</option>
              </select>
            </div>
            <div><label className="block text-sm text-gray-600 mb-1">Owner Name *</label><input required name="ownerName" value={formData.ownerName} onChange={handleInputChange} className="w-full border p-2 rounded focus:ring focus:ring-indigo-200" /></div>
            <div><label className="block text-sm text-gray-600 mb-1">Owner Phone *</label><input required name="ownerPhone" value={formData.ownerPhone} onChange={handleInputChange} className="w-full border p-2 rounded focus:ring focus:ring-indigo-200" /></div>
            
            <div className="md:col-span-2 flex justify-end mt-4">
              <button type="submit" className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700">Save Vehicle</button>
            </div>
          </form>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-4 border-b flex justify-between items-center">
            <div className="relative w-64">
              <input type="text" placeholder="Search vehicles..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring focus:ring-indigo-200" />
              <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
            </div>
          </div>
          {loading ? (
            <div className="p-8 text-center text-gray-500">Loading vehicles...</div>
          ) : filteredVehicles.length === 0 ? (
            <div className="p-8 text-center text-gray-500">No vehicles found. {vehicles.length > 0 && search ? 'Try a different search term.' : 'Add your first vehicle!'}</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 text-gray-600 text-sm">
                    <th className="p-4 border-b font-medium">Reg No.</th>
                    <th className="p-4 border-b font-medium">Vehicle</th>
                    <th className="p-4 border-b font-medium">Owner</th>
                    <th className="p-4 border-b font-medium">Type</th>
                    <th className="p-4 border-b font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredVehicles.map((vehicle) => (
                    <tr key={vehicle._id} className="hover:bg-gray-50 border-b last:border-0 text-sm">
                      <td className="p-4 font-medium text-indigo-600">{vehicle.registrationNumber}</td>
                      <td className="p-4">{vehicle.manufacturer} {vehicle.model} ({vehicle.year})</td>
                      <td className="p-4">
                        <div>{vehicle.ownerName}</div>
                        <div className="text-gray-500 text-xs">{vehicle.ownerPhone}</div>
                      </td>
                      <td className="p-4"><span className="px-2 py-1 bg-gray-100 rounded text-xs">{vehicle.vehicleType}</span></td>
                      <td className="p-4 flex justify-end space-x-2">
                        <button onClick={() => handleEdit(vehicle)} className="text-blue-600 hover:text-blue-800 p-1"><Edit2 size={18} /></button>
                        <button onClick={() => handleDelete(vehicle._id)} className="text-red-600 hover:text-red-800 p-1"><Trash2 size={18} /></button>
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

export default Vehicles;
