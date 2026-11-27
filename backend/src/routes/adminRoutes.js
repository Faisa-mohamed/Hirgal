import { Router } from 'express';
import { overview, users, verifySeller } from '../controllers/adminController.js';
import { protect, allowRoles } from '../middleware/auth.js';
const router = Router();
router.use(protect, allowRoles('admin'));
router.get('/overview', overview);
router.get('/users', users);
router.patch('/sellers/:id/verification', verifySeller);
export default router;
