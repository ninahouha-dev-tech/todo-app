export type Priority = 'low' | 'medium' | 'high';

export interface Task {
  id: number;
  title: string;
  description?: string;
  priority: Priority;
  due_date?: string;
  is_completed: boolean;
}

export interface TaskFormData {
  title: string;
  description: string;
  priority: Priority;
  due_date: string;
}

export interface ChartData {
  name: string;
  value: number;
  color: string;
}

export const API_URL = 'http://localhost:5000/api/tasks';

export const PRIORITY_CONFIG: Record<Priority, { label: string; color: string; border: string }> = {
  high: { 
    label: 'Haute', 
    color: 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300', 
    border: 'border-red-600' 
  },
  medium: { 
    label: 'Moyenne', 
    color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300', 
    border: 'border-yellow-500' 
  },
  low: { 
    label: 'Basse', 
    color: 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300', 
    border: 'border-green-600' 
  }
};
