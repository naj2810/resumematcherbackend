import { Router } from 'express';
import { syncUser, getMe, updateProfile } from '../controllers/authController';
import { requireAuth } from '../middleware/auth';
import multer from 'multer';
import fs from 'fs';
import path from 'path';

const uploadDir = path.join(__dirname, '../../uploads');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        cb(null, `profile-${Date.now()}${path.extname(file.originalname)}`);
    }
});
const upload = multer({ storage });

const router = Router();

router.post('/sync', requireAuth, syncUser);
router.get('/me', requireAuth, getMe);
router.put('/profile', requireAuth, upload.single('profilePicture'), updateProfile);

export default router;
