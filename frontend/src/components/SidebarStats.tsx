import React from 'react';
import { BarChart3 } from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip as RechartsTooltip } from 'recharts';
import type { ChartData } from '../types/task.types';

interface SidebarStatsProps {
  stats: {
    total: number;
    completed: number;
    active: number;
    overdue: number;
    rate: number;
  };
  chartData: ChartData[];
}

const SidebarStats: React.FC<SidebarStatsProps> = ({ stats, chartData }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
      <h2 className="text-lg font-bold mb-4 flex items-center gap-2 text-gray-900 dark:text-white">
        <BarChart3 size={20} className="text-indigo-600" /> Tableau de bord
      </h2>
      <div className="flex items-center justify-between mb-6">
        <div className="relative w-32 h-32" style={{ minWidth: '128px', minHeight: '128px' }}>
            <PieChart width={128} height={128}>
              <Pie data={chartData} innerRadius={35} outerRadius={50} paddingAngle={5} dataKey="value">
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <RechartsTooltip />
            </PieChart>
          <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none">
            <span className="text-2xl font-black text-indigo-700 dark:text-indigo-400">{stats.rate}%</span>
            <span className="text-xs text-gray-500 font-semibold">Succès</span>
          </div>
        </div>
        <div className="space-y-2 text-sm font-medium">
          <div className="flex justify-between w-32 text-gray-700 dark:text-gray-300"><span>Total:</span> <strong>{stats.total}</strong></div>
          <div className="flex justify-between w-32 text-emerald-600"><span>Fait:</span> <strong>{stats.completed}</strong></div>
          <div className="flex justify-between w-32 text-blue-600"><span>Actif:</span> <strong>{stats.active}</strong></div>
          {stats.overdue > 0 && <div className="flex justify-between w-32 text-red-600 font-bold"><span>En retard:</span> <strong>{stats.overdue}</strong></div>}
        </div>
      </div>
    </div>
  );
};

export default SidebarStats;
