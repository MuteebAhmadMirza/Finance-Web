import { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';

const JWT_SECRET: jwt.Secret = process.env.JWT_SECRET || 'finance-app-secret-key-2024';

export interface AuthenticatedRequest extends Request {
    user?: {
        id: string;
        email: string;
        name: string;
    };
}

export const authenticate = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;
    console.log(`🔐 Auth Middleware - Path: ${req.path}`);
    console.log(`   Header received: ${authHeader ? 'Yes' : 'No'}`);
    if (authHeader) console.log(`   Header value: ${authHeader.substring(0, 20)}...`);

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        console.log('❌ No Bearer token found or invalid format');
        return res.status(401).json({ error: 'Unauthorized' });
    }

    const token = authHeader.substring(7);

    try {
        const payload = jwt.verify(token, JWT_SECRET as jwt.Secret) as { id: string; email: string };
        req.user = {
            id: payload.id,
            email: payload.email,
            name: '', // Will be populated from database if needed
        };
        next();
    } catch (error) {
        return res.status(401).json({ error: 'Invalid or expired token' });
    }
};
