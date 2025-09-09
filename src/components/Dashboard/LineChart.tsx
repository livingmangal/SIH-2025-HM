import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { motion } from 'framer-motion';

interface LineChartData {
  name: string;
  HR: number;
  HC: number;
  MI: number;
  DC: number;
}

const data: LineChartData[] = [
  { name: 'Jan', HR: 65, HC: 45, MI: 78, DC: 34 },
  { name: 'Feb', HR: 72, HC: 52, MI: 82, DC: 41 },
  { name: 'Mar', HR: 68, HC: 48, MI: 75, DC: 38 },
  { name: 'Apr', HR: 75, HC: 55, MI: 88, DC: 45 },
  { name: 'May', HR: 82, HC: 62, MI: 92, DC: 52 },
  { name: 'Jun', HR: 79, HC: 58, MI: 85, DC: 48 },
  { name: 'Jul', HR: 85, HC: 65, MI: 95, DC: 55 },
];

const ContaminationLineChart: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Contamination Index Trends
        </h3>
        <select className="text-sm border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-1 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300">
          <option>Last 7 days</option>
          <option>Last 30 days</option>
          <option>Last 90 days</option>
        </select>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e7ff" />
            <XAxis 
              dataKey="name" 
              stroke="#6b7280"
              fontSize={12}
            />
            <YAxis 
              stroke="#6b7280"
              fontSize={12}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1f2937',
                border: 'none',
                borderRadius: '8px',
                color: '#f3f4f6'
              }}
            />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="HR" 
              stroke="#1976D2" 
              strokeWidth={2}
              dot={{ fill: '#1976D2', strokeWidth: 2, r: 4 }}
              name="Health Risk Index"
            />
            <Line 
              type="monotone" 
              dataKey="HC" 
              stroke="#5D4037" 
              strokeWidth={2}
              dot={{ fill: '#5D4037', strokeWidth: 2, r: 4 }}
              name="Heavy Contamination"
            />
            <Line 
              type="monotone" 
              dataKey="MI" 
              stroke="#E53935" 
              strokeWidth={2}
              dot={{ fill: '#E53935', strokeWidth: 2, r: 4 }}
              name="Microbial Index"
            />
            <Line 
              type="monotone" 
              dataKey="DC" 
              stroke="#B0BEC5" 
              strokeWidth={2}
              dot={{ fill: '#B0BEC5', strokeWidth: 2, r: 4 }}
              name="Dissolved Compounds"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

export default ContaminationLineChart;