import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import Resume from '../models/Resume';
import User from '../models/User';
import { extractTextFromPDFBuffer } from '../services/pdfService';

export const uploadResume = async (req: AuthRequest, res: Response) => {
    try {
        if (!req.user) return res.status(401).json({ error: 'User not synced' });
        if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

        // Check plan limits
        if (req.user.plan === 'free' && req.user.uploadCount >= 3) {
            return res.status(403).json({ error: 'Free limit reached. Please upgrade to Premium.' });
        }

        const extractedText = await extractTextFromPDFBuffer(req.file.buffer);

        const resume = await Resume.create({
            userId: req.user._id,
            filename: req.file.originalname,
            extractedText: extractedText,
            fileData: req.file.buffer,
            contentType: req.file.mimetype
        });

        // Increment user upload count
        await User.findByIdAndUpdate(req.user._id, { $inc: { uploadCount: 1 } });

        res.status(201).json({ message: 'Resume uploaded successfully', resumeId: resume._id, extractedText: extractedText.substring(0, 500) + '...' });
    } catch (error: any) {
        console.error(error);
        res.status(500).json({ error: `Server Error: ${error.message || error}` });
    }
};

export const getResumes = async (req: AuthRequest, res: Response) => {
    try {
        if (!req.user) return res.status(401).json({ error: 'User not synced' });

        const resumes = await Resume.find({ userId: req.user._id }).select('-fileData'); // Exclude heavy buffer
        res.json(resumes);
    } catch (error) {
        res.status(500).json({ error: 'Server Error' });
    }
};
