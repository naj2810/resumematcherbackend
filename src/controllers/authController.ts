import { Response } from 'express';
import User from '../models/User';
import { AuthRequest } from '../middleware/auth';

export const syncUser = async (req: AuthRequest, res: Response) => {
    try {
        if (!req.auth?.payload) return res.status(401).json({ error: 'Unauthorized' });

        const sub = req.auth.payload.sub as string;
        // Auth0 access tokens may not contain email/name by default unless custom claims are added.
        // We will accept them from the request body if sent by the frontend's user profile.
        const { email, name } = req.body;
        
        // Find or create
        let user = await User.findOne({ keycloakId: sub });
        if (!user) {
            user = await User.create({
                keycloakId: sub,
                email: email || `${sub}@domain.local`,
                name: name || 'Unknown User',
                plan: 'free',
                uploadCount: 0
            });
        }
        res.json({ message: 'User synced successfully', user });
    } catch (error) {
        res.status(500).json({ error: 'Server Error' });
    }
};

export const getMe = async (req: AuthRequest, res: Response) => {
    try {
        if (!req.auth?.payload) return res.status(401).json({ error: 'Unauthorized' });
        const sub = req.auth.payload.sub as string;
        
        const user = await User.findOne({ keycloakId: sub });
        if (!user) return res.status(404).json({ error: 'User not found' });
        
        res.json(user);
    } catch (error) {
        res.status(500).json({ error: 'Server Error' });
    }
};

export const updateProfile = async (req: AuthRequest, res: Response) => {
    try {
        if (!req.auth?.payload) return res.status(401).json({ error: 'Unauthorized' });
        const sub = req.auth.payload.sub as string;
        const { name } = req.body;
        
        const user = await User.findOne({ keycloakId: sub });
        if (!user) return res.status(404).json({ error: 'User not found' });
        
        if (name) user.name = name;
        
        if (req.file) {
            user.profilePicture = `/uploads/${req.file.filename}`;
        }
        
        await user.save();
        res.json(user);
    } catch (error) {
        res.status(500).json({ error: 'Profile Update Error' });
    }
};
