import db from '../config/db';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

const UserModel = {
    create: async (username: string, email: string, passwordHash: string) => {
        const [result] = await db.query<ResultSetHeader>(
            'INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
            [username, email, passwordHash]
        );
        return result.insertId;
    },
    findByEmail: async (email: string) => {
        const [rows] = await db.query<RowDataPacket[]>('SELECT * FROM users WHERE email = ?', [email]);
        return rows[0];
    },
    findById: async (id: number) => {
        const [rows] = await db.query<RowDataPacket[]>('SELECT * FROM users WHERE id = ?', [id]);
        return rows[0];
    },
    update: async (id: number, username: string, email: string, password?: string) => {
        let query = 'UPDATE users SET username = ?, email = ?';
        const params: any[] = [username, email];

        if (password) {
            query += ', password = ?';
            params.push(password);
        }

        query += ' WHERE id = ?';
        params.push(id);

        await db.query(query, params);
    }
};
export default UserModel;