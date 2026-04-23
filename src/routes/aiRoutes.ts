import { Router } from 'express';
import { calculateMatch, getImprovedResume, generateInterview, downloadImprovedPDF } from '../controllers/aiController';
import { requireAuth } from '../middleware/auth';

const router = Router();

router.post('/match', requireAuth, calculateMatch);
router.post('/improve', requireAuth, getImprovedResume);
router.post('/interview', requireAuth, generateInterview);
router.post('/download', requireAuth, downloadImprovedPDF);

export default router;
