import TaskModel from '../models/taskModel';
import { Task, CreateTaskDTO, UpdateTaskDTO } from '../types/task.types';

const TaskService = {
    getAllTasks: async (userId: number): Promise<Task[]> => {
        return await TaskModel.findAll(userId);
    },

    addTask: async (data: Partial<CreateTaskDTO>, userId: number): Promise<Task> => {
        if (!data.title) throw new Error("Le titre est obligatoire");
        
        const newTask: CreateTaskDTO = {
            title: data.title,
            description: data.description || '',
            category: data.category || 'Général',
            priority: data.priority || 'medium',
            due_date: data.due_date
        };
        
        return await TaskModel.create(newTask, userId);
    },

    updateTask: async (id: number, userId: number, data: UpdateTaskDTO): Promise<Task | null> => {
        return await TaskModel.update(id, userId, data);
    },

    removeTask: async (id: number, userId: number): Promise<void> => {
        return await TaskModel.delete(id, userId);
    }
};

export default TaskService;