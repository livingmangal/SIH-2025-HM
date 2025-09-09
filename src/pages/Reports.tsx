import React from 'react';
import { motion } from 'framer-motion';

const Reports: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Reports</h1>
      <p className="text-gray-600 dark:text-gray-400">
        Generate and manage contamination analysis reports
      </p>
      
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-8 text-center">
        <p className="text-gray-500 dark:text-gray-400">Reports section coming soon...</p>
      </div>
    </motion.div>
  );
};

export default Reports;