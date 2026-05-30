import express from 'express';
import bookController from '../controllers/book.controller';

const router = express.Router();

router.get('/', bookController.getAll);

export default router;