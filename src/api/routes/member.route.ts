import express from 'express';
import memberController from '../controllers/member.controller';

const router = express.Router();

router.get('/', memberController.getAll);

export default router;