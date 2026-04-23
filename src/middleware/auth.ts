import { Request, Response, NextFunction } from 'express';
import { auth } from 'express-oauth2-jwt-bearer';
import User, { IUser } from '../models/User';

// Define the custom request interface
export interface AuthRequest extends Request {
    user?: IUser;
    auth?: any; // The payload attached by strict express-oauth2-jwt-bearer
}

export const checkJwt = auth({
    audience: process.env.AUTH0_AUDIENCE,
    issuerBaseURL: process.env.AUTH0_ISSUER_BASE_URL,
});

export const requireAuth = [
    checkJwt,
    async (req: AuthRequest, res: Response, next: NextFunction) => {
        try {
            // The auth middleware above ensures req.auth contains the token payload
            const userId = req.auth?.payload.sub;
            if (!userId) {
                return res.status(401).json({ error: 'Unauthorized: Invalid token sub' });
            }

            const user = await User.findOne({ keycloakId: userId });
            if (user) {
                req.user = user;
            }
            // If user doesn't exist yet, it's fine. /api/auth/sync will handle it.
            next();
        } catch (error) {
            next(error);
        }
    }
];
