const router=require('express').Router();
const c=require('../controllers/invoiceController');
const {requireAuth,requireRole}=require('../middleware/auth');
router.use(requireAuth); router.get('/',c.getAll); router.post('/',requireRole('admin'),c.create); router.put('/:id',requireRole('admin'),c.update); router.delete('/:id',requireRole('admin'),c.remove); router.patch('/:id/pay',requireRole('admin'),c.markPaid); module.exports=router;
