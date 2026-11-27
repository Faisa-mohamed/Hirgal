import { Router } from 'express';
import { createBooking, myBookings, updateBooking } from '../controllers/bookingController.js';
import { protect, allowRoles } from '../middleware/auth.js';
const router = Router();
router.use(protect);
router.get('/mine', myBookings);
router.post('/', allowRoles('customer'), createBooking);
router.patch('/:id/status', allowRoles('seller'), updateBooking);
export default router;
