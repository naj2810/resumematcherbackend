import multer from 'multer';

// Use memory storage so we can read the buffer and save it to MongoDB directly
// instead of saving to disk, ensuring it works seamlessly on serverless/ephemeral environments like Vercel/Render.
const storage = multer.memoryStorage();

export const upload = multer({
    storage: storage,
    limits: {
        fileSize: 5 * 1024 * 1024, // 5MB limit
    },
    fileFilter: (req, file, cb) => {
        if (file.mimetype === 'application/pdf') {
            cb(null, true);
        } else {
            cb(new Error('Only PDF files are allowed!'));
        }
    }
});
