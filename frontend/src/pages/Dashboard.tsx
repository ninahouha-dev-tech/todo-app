import { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import { 
  CheckCircle2, Sun, Moon, Search, LogOut 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import SidebarStats from '../components/SidebarStats';
import TaskForm from '../components/TaskForm';
import TaskItem from '../components/TaskItem';
import { API_URL } from '../types/task.types';
import type { Task, TaskFormData, ChartData } from '../types/task.types';

export default function Dashboard() {
  // --- STATE ---
  const [tasks, setTasks] = useState<Task[]>([]);
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [filter, setFilter] = useState<'all' | 'completed' | 'active'>('all');
  const [search, setSearch] = useState<string>('');
  
  const { user, logout } = useAuth();

  // --- EFFECTS ---
  
  const fetchTasks = async () => {
    try {
      const res = await axios.get<Task[]>(API_URL);
      setTasks(res.data);
    } catch (err) {
      console.error("Erreur chargement:", err);
    }
  };

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [darkMode]);

  useEffect(() => {
    fetchTasks();
  }, []);

  // --- ACTIONS ---

  const handleCreateTask = async (formData: TaskFormData) => {
    try {
      const res = await axios.post<Task>(API_URL, formData);
      setTasks([res.data, ...tasks]);
    } catch (err) {
      console.error("Erreur création:", err);
    }
  };

  const toggleTask = async (task: Task) => {
    try {
      const updatedStatus = !task.is_completed;
      await axios.put(`${API_URL}/${task.id}`, { is_completed: updatedStatus });
      setTasks(tasks.map(t => t.id === task.id ? { ...t, is_completed: updatedStatus } : t));
    } catch (err) {
      console.error("Erreur update:", err);
    }
  };

  const deleteTask = async (id: number) => {
    if(!window.confirm("Supprimer cette tâche ?")) return;
    try {
      await axios.delete(`${API_URL}/${id}`);
      setTasks(tasks.filter(t => t.id !== id));
    } catch (err) {
      console.error("Erreur suppression:", err);
    }
  };

  // --- COMPUTED DATA ---

  const filteredTasks = useMemo(() => {
    return tasks.filter(t => {
      const matchesFilter = filter === 'all' 
        ? true 
        : filter === 'completed' ? t.is_completed : !t.is_completed;
      const matchesSearch = t.title.toLowerCase().includes(search.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [tasks, filter, search]);

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.is_completed).length;
    const active = total - completed;
    const overdue = tasks.filter(t => !t.is_completed && t.due_date && new Date(t.due_date) < new Date()).length;
    const rate = total === 0 ? 0 : Math.round((completed / total) * 100);

    return { total, completed, active, overdue, rate };
  }, [tasks]);

  const chartData: ChartData[] = [
    { name: 'Terminées', value: stats.completed, color: '#10B981' }, 
    { name: 'En cours', value: stats.active, color: '#3B82F6' },
  ];

  // --- RENDER ---

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-900'}`}>
      
      {/* Header */}
      <header className="sticky top-0 z-10 backdrop-blur-md bg-white/90 dark:bg-gray-900/90 border-b border-gray-200 dark:border-gray-800 px-6 py-4 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-600 p-2 rounded-lg text-white">
            <CheckCircle2 size={24} />
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-700 to-purple-700 bg-clip-text text-transparent">
            ToDo Master TS
          </h1>
        </div>
        <div className="flex items-center gap-4">
            <div className="hidden md:block font-medium text-gray-600 dark:text-gray-300">
                Bonjour, <span className="font-bold text-indigo-600 dark:text-indigo-400">{user?.username}</span>
            </div>
            <button 
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            >
            {darkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-gray-600" />}
            </button>
            <button
                onClick={logout}
                className="p-2 rounded-full hover:bg-red-100 dark:hover:bg-red-900/30 text-red-600 transition-colors"
                title="Déconnexion"
            >
                <LogOut size={20} />
            </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column */}
        <div className="space-y-6">
          <SidebarStats stats={stats} chartData={chartData} />
          <TaskForm onSubmit={handleCreateTask} />
        </div>

        {/* Right Column: List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex flex-col sm:flex-row gap-4 justify-between bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 text-gray-500" size={20} />
              <input 
                type="text" 
                placeholder="Rechercher..." 
                className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-900 rounded-lg outline-none focus:ring-2 focus:ring-indigo-600 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder:text-gray-500"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
                {(['all', 'active', 'completed'] as const).map((f) => (
                    <button 
                        key={f}
                        onClick={() => setFilter(f)} 
                        className={`px-4 py-2 rounded-lg text-sm font-bold capitalize transition-colors ${filter === f ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200' : 'text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700'}`}
                    >
                        {f === 'all' ? 'Tout' : f === 'active' ? 'En cours' : 'Terminé'}
                    </button>
                ))}
            </div>
          </div>

          <div className="space-y-4">
            {filteredTasks.length === 0 ? (
              <div className="text-center py-12 text-gray-500 font-medium"><p>Aucune tâche trouvée.</p></div>
            ) : (
              filteredTasks.map(task => (
                <TaskItem 
                  key={task.id} 
                  task={task} 
                  onToggle={toggleTask} 
                  onDelete={deleteTask} 
                />
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
