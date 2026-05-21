import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import Resume from '../models/Resume';
import Job from '../models/Job';
import { matchResume, improveResume, generateInterviewQuestions, chatWithResume } from '../services/aiService';
import { generateResumePDF } from '../services/pdfGeneratorService';

export const calculateMatch = async (req: AuthRequest, res: Response) => {
    try {
        const { resumeId, jobId } = req.body;

        const resume = await Resume.findById(resumeId);
        const job = await Job.findById(jobId);

        if (!resume || !job) return res.status(404).json({ error: 'Resume or Job not found' });
        if (resume.userId.toString() !== req.user?._id.toString()) return res.status(403).json({ error: 'Forbidden' });

        const matchResult = await matchResume(resume.extractedText, job.description);
        res.json(matchResult);
    } catch (error: any) {
        console.error("AI Match Exception:", error);
        res.status(500).json({ error: error.message || 'AI Match Error' });
    }
};

export const getImprovedResume = async (req: AuthRequest, res: Response) => {
    try {
        const { resumeId, jobId } = req.body;

        if (req.user?.plan !== 'premium') {
            return res.status(403).json({ error: 'Premium feature only.' });
        }

        const resume = await Resume.findById(resumeId);
        const job = await Job.findById(jobId);
        if (!resume || !job) return res.status(404).json({ error: 'Not found' });

        const improved = await improveResume(resume.extractedText, job.description);
        res.json({ improvedText: improved });
    } catch (error) {
        res.status(500).json({ error: 'AI Improve Error' });
    }
};

export const generateInterview = async (req: AuthRequest, res: Response) => {
    try {
        const { resumeId, jobId } = req.body;

        const resume = await Resume.findById(resumeId);
        const job = await Job.findById(jobId);
        if (!resume || !job) return res.status(404).json({ error: 'Not found' });

        const questions = await generateInterviewQuestions(resume.extractedText, job.description);
        res.json(questions);
    } catch (error) {
        res.status(500).json({ error: 'AI Interview Gen Error' });
    }
};

export const downloadImprovedPDF = async (req: AuthRequest, res: Response) => {
    try {
        const { improvedText } = req.body;
        if (!improvedText) return res.status(400).json({ error: 'No text provided' });

        const pdfBuffer = await generateResumePDF(improvedText);

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'attachment; filename=improved_resume.pdf');
        res.send(pdfBuffer);
    } catch (error) {
        res.status(500).json({ error: 'PDF Generation Error' });
    }
};

export const handleResumeChat = async (req: AuthRequest, res: Response) => {
    try {
        const { resumeId, question, history = [] } = req.body;

        const resume = await Resume.findById(resumeId);
        if (!resume) return res.status(404).json({ error: 'Resume not found' });
        if (resume.userId.toString() !== req.user?._id.toString()) return res.status(403).json({ error: 'Forbidden' });

        const answer = await chatWithResume(resume.extractedText, history, question);
        res.json({ answer });
    } catch (error: any) {
        console.error("AI Chat Exception:", error);
        res.status(500).json({ error: error.message || 'AI Chat Error' });
    }
};
