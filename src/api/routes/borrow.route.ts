import express from 'express';
import borrowController from '../controllers/borrow.controller';
import validate from '../../middlewares/validate';
import { borrowSchema } from '../../validations/borrow.validation';

const router = express.Router();

router.post('/', validate(borrowSchema), borrowController.borrowBook);
router.post('/return', validate(borrowSchema), borrowController.returnBook);

export default router;