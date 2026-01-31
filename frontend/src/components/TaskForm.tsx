import { useState } from 'react';
import { Plus } from 'lucide-react';
import type { Priority, TaskFormData } from '../types/task.types';

interface TaskFormProps {
  onSubmit: (formData: TaskFormData) => Promise<void>;
}

const TaskForm: React.FC<TaskFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<TaskFormData>({
    title: '',
    description: '',
    priority: 'medium',
    due_date: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title) return;
    await onSubmit(formData);
    setFormData({ 
      title: '', 
      description: '', 
      priority: 'medium', 
      due_date: '' 
    });
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
      <h2 className="text-lg font-bold mb-4 flex items-center gap-2 text-gray-900 dark:text-white">
        <Plus size={20} className="text-indigo-600" /> Nouvelle Tâche
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input 
          type="text" 
          placeholder="Titre de la tâche..." 
          className="w-full p-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-indigo-600 outline-none text-gray-900 dark:text-white placeholder:text-gray-500 font-medium"
          value={formData.title}
          onChange={(e) => setFormData({...formData, title: e.target.value})}
          required
        />
        <textarea 
          placeholder="Description" 
          rows={2}
          className="w-full p-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-indigo-600 outline-none resize-none text-gray-900 dark:text-white placeholder:text-gray-500"
          value={formData.description}
          onChange={(e) => setFormData({...formData, description: e.target.value})}
        ></textarea>
        <div className="grid grid-cols-2 gap-3">
          <select 
            className="p-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white font-medium"
            value={formData.priority}
            onChange={(e) => setFormData({...formData, priority: e.target.value as Priority})}
          >
            <option value="low">Priorité Basse</option>
            <option value="medium">Priorité Moyenne</option>
            <option value="high">Priorité Haute</option>
          </select>
          <input 
            type="datetime-local" 
            className="p-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white font-medium"
            value={formData.due_date}
            onChange={(e) => setFormData({...formData, due_date: e.target.value})}
          />
        </div>
        <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded-xl shadow-md transition-transform active:scale-95 flex items-center justify-center gap-2">
            <Plus size={24} /> Ajouter la tâche
        </button>
      </form>
    </div>
  );
};

export default TaskForm;
