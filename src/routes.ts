import { Router } from 'express';
import { getAnimales, createAnimal } from './controllers';

const router = Router();

router.get('/api/datos', getAnimales);
router.post('/api/datos', createAnimal);

export default router;
