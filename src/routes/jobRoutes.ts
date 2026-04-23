import { Router } from 'express';
import { addJob, getJobs } from '../controllers/jobController';
import { requireAuth } from '../middleware/auth';

const router = Router();

router.post('/add', requireAuth, addJob);
router.get('/', requireAuth, getJobs);

export default router;
