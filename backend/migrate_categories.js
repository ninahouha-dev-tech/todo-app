const mysql = require('mysql2/promise');
require('dotenv').config();

async function migrateCategories() {
    console.log('--- Migration Categories ---');
    
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        database: process.env.DB_NAME || 'todo_db'
    });

    try {
        // 1. Create Categories Table
        await connection.query(`
            CREATE TABLE IF NOT EXISTS categories (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(50) NOT NULL,
                color VARCHAR(20) DEFAULT '#3B82F6',
                user_id INT NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
            )
        `);
        console.log('TABLE categories: OK');

        // 2. Add category_id column to tasks (nullable for now)
        try {
            await connection.query('ALTER TABLE tasks ADD COLUMN category_id INT');
            console.log('COLUMN category_id added to tasks: OK');
            
            await connection.query(`
                ALTER TABLE tasks 
                ADD CONSTRAINT fk_task_category 
                FOREIGN KEY (category_id) REFERENCES categories(id) 
                ON DELETE SET NULL
            `);
             console.log('CONSTRAINT fk_task_category added: OK');

        } catch (err) {
            if (err.code === 'ER_DUP_FIELDNAME') {
                 console.log('COLUMN category_id already exists: SKIPPED');
            } else {
                console.warn('Error modifying tasks table:', err.message);
            }
        }

    } catch (error) {
        console.error('FATAL ERROR:', error);
    } finally {
        await connection.end();
    }
}

migrateCategories();
