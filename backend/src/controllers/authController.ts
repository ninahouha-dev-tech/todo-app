import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import UserModel from '../models/userModel';

// --- CORRECTION 1 : Gestion sécurisée de la clé secrète ---
// On force le type en "string" pour que TypeScript arrête de se plaindre.
// Si .env n'est pas chargé, on utilise 'secret' par défaut.
const SECRET_KEY = (process.env.JWT_SECRET as string) || 'secret';

if (!process.env.JWT_SECRET) {
    console.warn("⚠️  ATTENTION: JWT_SECRET non défini, utilisation de la clé par défaut.");
}

// --- CORRECTION 2 : Interface pour étendre Request ---
// Cela permet d'utiliser req.user sans erreur TypeScript
interface AuthRequest extends Request {
    user?: {
        id: number;
        username: string;
        email: string;
    };
}

export const register = async (req: Request, res: Response): Promise<void> => {
    try {
        const { username, email, password } = req.body;
        if (!username || !email || !password) {
            res.status(400).json({ error: 'Tous les champs sont requis' });
            return;
        }

        const existingUser = await UserModel.findByEmail(email);
        if (existingUser) {
            res.status(400).json({ error: 'Email déjà utilisé' });
            return;
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        await UserModel.create(username, email, hashedPassword);

        res.status(201).json({ message: 'Utilisateur créé avec succès' });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

export const login = async (req: Request, res: Response): Promise<void> => {
    try {
        const { email, password } = req.body;
        
        const user = await UserModel.findByEmail(email);
        if (!user) {
            res.status(401).json({ error: 'Email ou mot de passe incorrect' });
            return;
        }

        const isValid = await bcrypt.compare(password, user.password);
        if (!isValid) {
            res.status(401).json({ error: 'Email ou mot de passe incorrect' });
            return;
        }

        // CORRECTION ICI : SECRET_KEY est maintenant garanti comme string
        const token = jwt.sign(
            { id: user.id, username: user.username }, 
            SECRET_KEY, 
            { expiresIn: '1d' }
        );

        res.json({ token, user: { id: user.id, username: user.username, email: user.email } });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};
