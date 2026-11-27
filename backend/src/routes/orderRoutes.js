import { Router } from 'express';
import { createOrder, myOrders, updateOrder } from '../controllers/orderController.js';
import { protect, allowRoles } from '../middleware/auth.js';
const router = Router();
router.use(protect);
router.get('/mine', myOrders);
router.post('/', allowRoles('customer'), createOrder);
router.patch('/:id/status', allowRoles('seller'), updateOrder);
export default router;
