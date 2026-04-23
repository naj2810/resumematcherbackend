import { Router } from 'express';
import { uploadResume, getResumes } from '../controllers/resumeController';
import { requireAuth } from '../middleware/auth';
import { upload } from '../middleware/upload';

const router = Router();

router.post('/upload', requireAuth, upload.single('resume'), uploadResume);
router.get('/', requireAuth, getResumes);

export default router;
