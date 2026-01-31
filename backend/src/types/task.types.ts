export type Priority = 'low' | 'medium' | 'high';

export interface Task {
    id: number;
    title: string;
    description?: string;
    category: string;
    priority: Priority;
    due_date?: Date | string; // String venant du JSON, Date venant de MySQL
    is_completed: boolean;
    created_at?: Date;
}

// Omit 'id' and 'created_at' for creation
export type CreateTaskDTO = Omit<Task, 'id' | 'created_at' | 'is_completed'>;
export type UpdateTaskDTO = Partial<CreateTaskDTO> & { is_completed?: boolean };