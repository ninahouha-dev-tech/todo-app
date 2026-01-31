import { Request, Response } from 'express';
import TaskService from '../services/taskService';

export const getTasks = async (req: Request, res: Response): Promise<void> => {
    try {
        const userId = req.user!.id;
        const tasks = await TaskService.getAllTasks(userId);
        res.json(tasks);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

export const createTask = async (req: Request, res: Response): Promise<void> => {
    try {
        const userId = req.user!.id;
        const newTask = await TaskService.addTask(req.body, userId);
        res.status(201).json(newTask);
    } catch (error: any) {
        res.status(400).json({ error: error.message });
    }
};

export const updateTask = async (req: Request, res: Response): Promise<void> => {
    try {
        const userId = req.user!.id;
        const id = parseInt(req.params.id as string);
        const updatedTask = await TaskService.updateTask(id, userId, req.body);
        res.json(updatedTask);
    } catch (error: any) {
        res.status(400).json({ error: error.message });
    }
};

export const deleteTask = async (req: Request, res: Response): Promise<void> => {
    try {
        const userId = req.user!.id;
        const id = parseInt(req.params.id as string);
        await TaskService.removeTask(id, userId);
        res.status(204).send();
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};