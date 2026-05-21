import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import Job from '../models/Job';

export const addJob = async (req: AuthRequest, res: Response) => {
    try {
        if (!req.user) return res.status(401).json({ error: 'User not synced' });
        
        const { title, description, link } = req.body;
        
        const job = await Job.create({
            userId: req.user._id,
            title,
            description,
            link
        });
        
        res.status(201).json(job);
    } catch (error: any) {
        console.error("Error in addJob:", error);
        res.status(500).json({ error: error.message || 'Server Error adding job' });
    }
};

export const getJobs = async (req: AuthRequest, res: Response) => {
    try {
        if (!req.user) return res.status(401).json({ error: 'User not synced' });
        
        const jobs = await Job.find({ userId: req.user._id });
        res.json(jobs);
    } catch (error: any) {
        console.error("Error in getJobs:", error);
        res.status(500).json({ error: error.message || 'Server Error fetching jobs' });
    }
};
