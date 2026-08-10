import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Plus, Edit2, Trash2, Search, X } from 'lucide-react';

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({
    customerName: '', phone: '', email: '', address: '', city: '', state: '', pincode: ''
  });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      const res = await api.get('/customers');
      setCustomers(res.data);
    } catch (err) {
      setError('Failed to fetch customers');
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
        await api.put(`/customers/${editId}`, formData);
        setSuccess('Customer updated successfully!');
      } else {
        await api.post('/customers', formData);
        setSuccess('Customer added successfully!');
      }
      setShowForm(false);
      setEditId(null);
      setFormData({ customerName: '', phone: '', email: '', address: '', city: '', state: '', pincode: '' });
      fetchCustomers();
    } catch (err) {
      setError(err.response?.data?.message || 'Error saving customer');
    }
  };

  const handleEdit = (customer) => {
    setFormData(customer);
    setEditId(customer._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this customer?')) {
      try {
        await api.delete(`/customers/${id}`);
        setSuccess('Customer deleted successfully!');
        fetchCustomers();
      } catch (err) {
        setError('Failed to delete customer');
      }
    }
  };

  const filteredCustomers = customers.filter(c => 
    c.customerName.toLowerCase().includes(search.toLowerCase()) ||
    c.phone.includes(search) ||
    c.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Customers</h2>
        {!showForm && (
          <button onClick={() => { setShowForm(true); setEditId(null); setFormData({ customerName: '', phone: '', email: '', address: '', city: '', state: '', pincode: '' }); }} className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-indigo-700">
            <Plus size={20} />
            <span>Add Customer</span>
          </button>
        )}
      </div>

      {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}
      {success && <div className="bg-green-100 text-green-700 p-3 rounded mb-4">{success}</div>}

      {showForm ? (
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">{editId ? 'Edit Customer' : 'Add New Customer'}</h3>
            <button onClick={() => setShowForm(false)} className="text-gray-500 hover:text-gray-700"><X size={24} /></button>
          </div>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div><label className="block text-sm text-gray-600 mb-1">Full Name *</label><input required name="customerName" value={formData.customerName} onChange={handleInputChange} className="w-full border p-2 rounded focus:ring focus:ring-indigo-200" /></div>
            <div><label className="block text-sm text-gray-600 mb-1">Phone *</label><input required type="tel" name="phone" value={formData.phone} onChange={handleInputChange} className="w-full border p-2 rounded focus:ring focus:ring-indigo-200" /></div>
            <div><label className="block text-sm text-gray-600 mb-1">Email *</label><input required type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full border p-2 rounded focus:ring focus:ring-indigo-200" /></div>
            <div><label className="block text-sm text-gray-600 mb-1">Address</label><input name="address" value={formData.address} onChange={handleInputChange} className="w-full border p-2 rounded focus:ring focus:ring-indigo-200" /></div>
            <div><label className="block text-sm text-gray-600 mb-1">City</label><input name="city" value={formData.city} onChange={handleInputChange} className="w-full border p-2 rounded focus:ring focus:ring-indigo-200" /></div>
            <div><label className="block text-sm text-gray-600 mb-1">State</label><input name="state" value={formData.state} onChange={handleInputChange} className="w-full border p-2 rounded focus:ring focus:ring-indigo-200" /></div>
            
            <div className="md:col-span-2 flex justify-end mt-4">
              <button type="submit" className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700">Save Customer</button>
            </div>
          </form>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-4 border-b flex justify-between items-center">
            <div className="relative w-64">
              <input type="text" placeholder="Search customers..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring focus:ring-indigo-200" />
              <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
            </div>
          </div>
          {loading ? (
            <div className="p-8 text-center text-gray-500">Loading customers...</div>
          ) : filteredCustomers.length === 0 ? (
            <div className="p-8 text-center text-gray-500">No customers found. {customers.length > 0 && search ? 'Try a different search term.' : 'Add your first customer!'}</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 text-gray-600 text-sm">
                    <th className="p-4 border-b font-medium">Name</th>
                    <th className="p-4 border-b font-medium">Contact</th>
                    <th className="p-4 border-b font-medium">Location</th>
                    <th className="p-4 border-b font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCustomers.map((customer) => (
                    <tr key={customer._id} className="hover:bg-gray-50 border-b last:border-0 text-sm">
                      <td className="p-4 font-medium text-gray-800">{customer.customerName}</td>
                      <td className="p-4">
                        <div>{customer.phone}</div>
                        <div className="text-gray-500 text-xs">{customer.email}</div>
                      </td>
                      <td className="p-4 text-gray-600">{customer.city ? `${customer.city}, ${customer.state}` : '-'}</td>
                      <td className="p-4 flex justify-end space-x-2">
                        <button onClick={() => handleEdit(customer)} className="text-blue-600 hover:text-blue-800 p-1"><Edit2 size={18} /></button>
                        <button onClick={() => handleDelete(customer._id)} className="text-red-600 hover:text-red-800 p-1"><Trash2 size={18} /></button>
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

export default Customers;
