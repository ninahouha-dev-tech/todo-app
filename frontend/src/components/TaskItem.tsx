import React from 'react';
import { 
  CheckCircle2, Circle, Trash2, Calendar, AlertCircle 
} from 'lucide-react';
import { PRIORITY_CONFIG } from '../types/task.types';
import type { Task } from '../types/task.types';

interface TaskItemProps {
  task: Task;
  onToggle: (task: Task) => void;
  onDelete: (id: number) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onToggle, onDelete }) => {
  const priorityStyle = PRIORITY_CONFIG[task.priority];
  const overdue = task.due_date && new Date(task.due_date) < new Date() && !task.is_completed;

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return null;
    return new Date(dateStr).toLocaleDateString('fr-FR', { 
      day: 'numeric', 
      month: 'short', 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className={`group relative bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all border-l-4 ${task.is_completed ? 'border-emerald-500 opacity-70 bg-gray-50' : priorityStyle.border}`}>
      <div className="flex items-start justify-between gap-4">
        <button 
          onClick={() => onToggle(task)} 
          className={`mt-1 flex-shrink-0 transition-colors ${task.is_completed ? 'text-emerald-600' : 'text-gray-400 hover:text-indigo-600'}`}
        >
          {task.is_completed ? <CheckCircle2 size={24} /> : <Circle size={24} />}
        </button>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <h3 className={`font-bold text-lg truncate ${task.is_completed ? 'line-through text-gray-500' : 'text-gray-900 dark:text-white'}`}>
              {task.title}
            </h3>
            
            <span className={`text-xs px-2 py-0.5 rounded-full font-bold border ${priorityStyle.color} border-transparent bg-opacity-50`}>
              {priorityStyle.label}
            </span>
          </div>
          
          {task.description && <p className="text-gray-700 dark:text-gray-300 text-sm mb-3 font-medium">{task.description}</p>}
          
          <div className="flex items-center gap-4 text-xs font-semibold text-gray-500">
            {task.due_date && (
              <div className={`flex items-center gap-1 ${overdue ? 'text-red-600 font-bold' : ''}`}>
                {overdue ? <AlertCircle size={14} /> : <Calendar size={14} />}
                {formatDate(task.due_date)}
              </div>
            )}
          </div>
        </div>
        <button 
          onClick={() => onDelete(task.id)} 
          className="opacity-0 group-hover:opacity-100 p-2 text-gray-400 hover:text-red-600 transition-all"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
