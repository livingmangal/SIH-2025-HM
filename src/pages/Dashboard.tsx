import React from 'react';
import { motion } from 'framer-motion';
import { FileCheck, AlertTriangle, Calculator, MessageSquare } from 'lucide-react';
import KPICard from '../components/Dashboard/KPICard';
import ContaminationLineChart from '../components/Dashboard/LineChart';
import ContaminationBarChart from '../components/Dashboard/BarChart';
import DataBreakdownPieChart from '../components/Dashboard/PieChart';
import GISHeatmap from '../components/Dashboard/GISMap';

const Dashboard: React.FC = () => {
  const kpiData = [
    {
      title: 'Files Processed',
      value: 1247,
      icon: FileCheck,
      color: 'bg-blue-600',
      trend: { value: 12, isPositive: true }
    },
    {
      title: 'Validation Errors',
      value: 23,
      icon: AlertTriangle,
      color: 'bg-red-600',
      trend: { value: 8, isPositive: false }
    },
    {
      title: 'Computations Complete',
      value: 892,
      icon: Calculator,
      color: 'bg-green-600',
      trend: { value: 15, isPositive: true }
    },
    {
      title: 'User Feedbacks',
      value: 156,
      icon: MessageSquare,
      color: 'bg-purple-600',
      trend: { value: 5, isPositive: true }
    }
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Monitor contamination data and system performance in real-time
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-sm text-gray-600 dark:text-gray-400">System Active</span>
        </div>
      </motion.div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiData.map((kpi, index) => (
          <KPICard key={index} {...kpi} />
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ContaminationLineChart />
        <GISHeatmap />
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ContaminationBarChart />
        </div>
        <DataBreakdownPieChart />
      </div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6"
      >
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {[
            { action: 'New water sample processed from Site A', time: '2 minutes ago', status: 'success' },
            { action: 'Validation error detected in soil data', time: '15 minutes ago', status: 'error' },
            { action: 'HC calculation completed for 45 samples', time: '1 hour ago', status: 'info' },
            { action: 'Monthly report generated successfully', time: '2 hours ago', status: 'success' },
          ].map((activity, index) => (
            <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className={`w-2 h-2 rounded-full ${
                activity.status === 'success' ? 'bg-green-500' :
                activity.status === 'error' ? 'bg-red-500' : 'bg-blue-500'
              }`} />
              <div className="flex-1">
                <p className="text-sm text-gray-900 dark:text-white">{activity.action}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;