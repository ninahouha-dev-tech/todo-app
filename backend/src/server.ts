import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// Import des routes
import authRoutes from './routes/authRoutes';
import taskRoutes from './routes/taskRoutes';


// Import Middleware
import { authenticateToken } from './middleware/authMiddleware';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// --- 1. TEST DE DÉMARRAGE : Vérifions si les imports sont valides ---
console.log("------------------------------------------------");
console.log("🔍 DIAGNOSTIC DU SERVEUR :");
console.log("Type de authRoutes :", typeof authRoutes);
console.log("Est-ce une fonction ? :", typeof authRoutes === 'function' ? "OUI ✅" : "NON ❌");
console.log("------------------------------------------------");

// --- 2. LOGGER CHAQUE REQUÊTE ---
app.use((req, res, next) => {
    console.log(`📡 REQUÊTE ENTRÉE : ${req.method} ${req.url}`);
    next();
});

// --- 3. ROUTE DE TEST SIMPLE (Sans contrôleur, sans auth) ---
// Testez ceci dans votre navigateur : http://localhost:5000/test
app.get('/test', (req, res) => {
    res.send("✅ Le serveur fonctionne ! Le problème vient des imports.");
});

// --- 4. MONTAGE DES ROUTES ---
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);


// Route "Canari" pour vérifier le montage des routes /api
app.get('/api/canary', (req, res) => {
    res.json({ 
        message: "🐥 Le canari est en vie ! Les routes /api sont montées.",
        timestamp: new Date().toISOString()
    });
});



// --- 5. GESTION 404 ---
app.use((req, res) => {
    console.log(`❌ AUCUNE ROUTE TROUVÉE POUR : ${req.originalUrl}`);
    console.log(`   👉 Vérifiez que authRoutes contient bien la route demandée.`);
    res.status(404).json({ error: `Route ${req.originalUrl} introuvable sur le serveur.` });
});

app.listen(PORT, () => {
    console.log(`🚀 Serveur lancé sur le port ${PORT}`);
    console.log("Testez ce lien : http://localhost:5000/test");
});