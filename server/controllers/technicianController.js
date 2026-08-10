const Technician = require('../models/Technician');

exports.getAllTechnicians = async (req, res) => {
  try {
    const technicians = await Technician.find().sort({ createdAt: -1 });
    res.status(200).json(technicians);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching technicians', error: error.message });
  }
};

exports.getTechnicianById = async (req, res) => {
  try {
    const technician = await Technician.findById(req.params.id);
    if (!technician) return res.status(404).json({ message: 'Technician not found' });
    res.status(200).json(technician);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching technician', error: error.message });
  }
};

exports.createTechnician = async (req, res) => {
  try {
    const technician = new Technician(req.body);
    const savedTechnician = await technician.save();
    res.status(201).json(savedTechnician);
  } catch (error) {
    res.status(400).json({ message: 'Error creating technician', error: error.message });
  }
};

exports.updateTechnician = async (req, res) => {
  try {
    const updatedTechnician = await Technician.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!updatedTechnician) return res.status(404).json({ message: 'Technician not found' });
    res.status(200).json(updatedTechnician);
  } catch (error) {
    res.status(400).json({ message: 'Error updating technician', error: error.message });
  }
};

exports.deleteTechnician = async (req, res) => {
  try {
    const deletedTechnician = await Technician.findByIdAndDelete(req.params.id);
    if (!deletedTechnician) return res.status(404).json({ message: 'Technician not found' });
    res.status(200).json({ message: 'Technician deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting technician', error: error.message });
  }
};
