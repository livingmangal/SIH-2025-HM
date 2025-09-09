import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { motion } from 'framer-motion';

interface BarChartData {
  location: string;
  pH: number;
  Turbidity: number;
  Nitrates: number;
  Phosphates: number;
}

const data: BarChartData[] = [
  { location: 'Site A', pH: 6.8, Turbidity: 12.4, Nitrates: 8.2, Phosphates: 2.1 },
  { location: 'Site B', pH: 7.2, Turbidity: 15.8, Nitrates: 12.5, Phosphates: 3.4 },
  { location: 'Site C', pH: 6.5, Turbidity: 18.2, Nitrates: 15.7, Phosphates: 4.8 },
  { location: 'Site D', pH: 7.0, Turbidity: 10.1, Nitrates: 6.3, Phosphates: 1.9 },
  { location: 'Site E', pH: 6.9, Turbidity: 14.5, Nitrates: 11.2, Phosphates: 2.8 },
];

const ContaminationBarChart: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Parameter Comparison by Location
        </h3>
        <div className="flex space-x-2">
          <button className="px-3 py-1 text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full">
            Current Week
          </button>
        </div>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e7ff" />
            <XAxis 
              dataKey="location" 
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
            <Bar 
              dataKey="pH" 
              fill="#1976D2" 
              name="pH Level"
              radius={[2, 2, 0, 0]}
            />
            <Bar 
              dataKey="Turbidity" 
              fill="#5D4037" 
              name="Turbidity (NTU)"
              radius={[2, 2, 0, 0]}
            />
            <Bar 
              dataKey="Nitrates" 
              fill="#E53935" 
              name="Nitrates (mg/L)"
              radius={[2, 2, 0, 0]}
            />
            <Bar 
              dataKey="Phosphates" 
              fill="#B0BEC5" 
              name="Phosphates (mg/L)"
              radius={[2, 2, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

export default ContaminationBarChart;