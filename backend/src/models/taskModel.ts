import { RowDataPacket, ResultSetHeader } from 'mysql2';
import db from '../config/db';
import { Task, CreateTaskDTO, UpdateTaskDTO } from '../types/task.types';

const TaskModel = {
    // On ajoute userId en paramètre
    findAll: async (userId: number): Promise<Task[]> => {
        const [rows] = await db.query<RowDataPacket[]>(
            'SELECT * FROM tasks WHERE user_id = ? ORDER BY created_at DESC', 
            [userId]
        );
        return rows as Task[];
    },

    create: async (task: CreateTaskDTO, userId: number): Promise<Task> => {
        const { title, description, category, priority, due_date } = task;
        const dateToInsert = due_date ? due_date : null;

        const [result] = await db.query<ResultSetHeader>(
            'INSERT INTO tasks (title, description, category, priority, due_date, user_id) VALUES (?, ?, ?, ?, ?, ?)',
            [title, description, category, priority, dateToInsert, userId]
        );
        return { id: result.insertId, ...task, is_completed: false } as Task;
    },

    update: async (id: number, userId: number, task: UpdateTaskDTO): Promise<Task | null> => {
        const fields: string[] = [];
        const values: any[] = [];
        Object.entries(task).forEach(([key, value]) => {
            if (value !== undefined) { fields.push(`${key} = ?`); values.push(value); }
        });
        if (fields.length === 0) return null;
        values.push(id);
        values.push(userId); // Sécurité : on vérifie que c'est bien sa tâche

        await db.query<ResultSetHeader>(`UPDATE tasks SET ${fields.join(', ')} WHERE id = ? AND user_id = ?`, values);
        return { id, ...task } as Task;
    },

    delete: async (id: number, userId: number): Promise<void> => {
        await db.query('DELETE FROM tasks WHERE id = ? AND user_id = ?', [id, userId]);
    }
};
export default TaskModel;