import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
    console.warn("ATTENTION: JWT_SECRET non défini dans les variables d'environnement (Middleware) !");
}
const SECRET_KEY = JWT_SECRET || 'secret';

// Extension de l'interface Request pour inclure l'utilisateur
declare global {
    namespace Express {
        interface Request {
            user?: { id: number; username: string };
        }
    }
}

export const authenticateToken = (req: Request, res: Response, next: NextFunction): void => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
        res.status(401).json({ error: 'Authentification requise' });
        return; 
    }

    jwt.verify(token, SECRET_KEY, (err: any, user: any) => {
        if (err) {
            res.status(403).json({ error: 'Token invalide' });
            return;
        }
        req.user = user as { id: number; username: string };
        next();
    });
};
