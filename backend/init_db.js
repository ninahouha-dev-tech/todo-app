const mysql = require('mysql2/promise');
require('dotenv').config();

async function initDB() {
    console.log('--- Initialisation de la Base de Données ---');
    
    // Connexion sans base de données pour pouvoir la créer si nécessaire
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || ''
    });

    try {
        // 1. Création de la DB
        await connection.query('CREATE DATABASE IF NOT EXISTS todo_db');
        console.log('DATABASE create/check: OK');

        await connection.query('USE todo_db');
        console.log('USE todo_db: OK');

        // 2. Création Table Users
        await connection.query(`
            CREATE TABLE IF NOT EXISTS users (
                id INT AUTO_INCREMENT PRIMARY KEY,
                username VARCHAR(50) NOT NULL,
                email VARCHAR(100) NOT NULL UNIQUE,
                password VARCHAR(255) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);
        console.log('TABLE users: OK');

        // 3. Création Table Tasks (si elle n'existe pas déjà)
        await connection.query(`
            CREATE TABLE IF NOT EXISTS tasks (
                id INT AUTO_INCREMENT PRIMARY KEY,
                title VARCHAR(255) NOT NULL,
                description TEXT,
                category VARCHAR(100) DEFAULT 'General',
                priority ENUM('low', 'medium', 'high') DEFAULT 'medium',
                due_date DATETIME NULL,
                is_completed BOOLEAN DEFAULT FALSE,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);
        console.log('TABLE tasks: OK');

        // 4. Ajout colonne user_id (ALTER)
        try {
            await connection.query('ALTER TABLE tasks ADD COLUMN user_id INT');
            console.log('COLUMN user_id added: OK');
        } catch (err) {
            if (err.code === 'ER_DUP_FIELDNAME') {
                console.log('COLUMN user_id already exists: SKIPPED');
            } else {
                throw err;
            }
        }

        // 5. Ajout Foreign Key
        try {
            await connection.query(`
                ALTER TABLE tasks 
                ADD CONSTRAINT fk_user 
                FOREIGN KEY (user_id) REFERENCES users(id) 
                ON DELETE CASCADE
            `);
            console.log('CONSTRAINT fk_user added: OK');
        } catch (err) {
            if (err.code === 'ER_DUP_KEYNAME' || err.code === 'ER_CANT_CREATE_TABLE') {
                console.log('CONSTRAINT fk_user already exists or invalid: SKIPPED (Check logs if critical)');
            } else {
                console.warn('Warning adding constraint:', err.message);
            }
        }

    } catch (error) {
        console.error('FATAL ERROR during DB Init:', error);
    } finally {
        await connection.end();
    }
}

initDB();
