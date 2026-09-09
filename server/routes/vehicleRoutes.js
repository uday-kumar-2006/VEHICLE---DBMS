const express = require('express');
const router = express.Router();
const c = require('../controllers/vehicleController');
const { requireAuth, requireRole } = require('../middleware/auth');
router.use(requireAuth);
router.get('/', c.getAllVehicles); router.get('/:id', c.getVehicleById);
router.post('/', requireRole('admin'), c.createVehicle); router.put('/:id', requireRole('admin'), c.updateVehicle); router.delete('/:id', requireRole('admin'), c.deleteVehicle);
module.exports = router;
