import express from 'express';
const router = express.Router();

import bookRoutes from './book.route';
import memberRoutes from './member.route';
import borrowRoutes from './borrow.route';

router.use('/books', bookRoutes);
router.use('/members', memberRoutes);
router.use('/borrows', borrowRoutes);

export default router;