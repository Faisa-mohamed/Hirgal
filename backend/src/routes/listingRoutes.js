
import { Router } from 'express';
import {
  listListings,
  getListing,
  createListing,
  updateListing,
  deleteListing,
  mine
} from '../controllers/listingController.js';

import { protect, allowRoles } from '../middleware/auth.js';
import upload from '../middleware/uploadMiddleware.js';

const router = Router();

router.get('/', listListings);
router.get('/mine', protect, allowRoles('seller'), mine);
router.get('/:id', getListing);

router.post(
  '/',
  protect,
  allowRoles('seller'),
  upload.array('images', 5),
  createListing
);

router.patch(
  '/:id',
  protect,
  allowRoles('seller'),
  upload.array('images', 5),
  updateListing
);

router.delete('/:id', protect, allowRoles('seller'), deleteListing);

export default router;
