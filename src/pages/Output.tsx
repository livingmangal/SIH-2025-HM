import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, FileText, Map, BarChart3, Share } from 'lucide-react';

const Output: React.FC = () => {
  const [selectedResults, setSelectedResults] = useState<string[]>([]);

  const results = [
    { id: '1', name: 'Water Quality Analysis - Site A', type: 'Analysis Report', date: '2024-01-15', status: 'Complete' },
    { id: '2', name: 'Contamination Heatmap - NYC Area', type: 'GIS Map', date: '2024-01-14', status: 'Complete' },
    { id: '3', name: 'Monthly Contamination Report', type: 'PDF Report', date: '2024-01-13', status: 'Complete' },
    { id: '4', name: 'Soil Analysis Data Export', type: 'Excel Report', date: '2024-01-12', status: 'Complete' },
  ];

  const toggleSelection = (id: string) => {
    setSelectedResults(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Output & Results</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          View and export processed contamination data and reports
        </p>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6"
      >
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <button className="flex items-center space-x-3 p-4 border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
              <BarChart3 className="text-blue-600" size={20} />
            </div>
            <div className="text-left">
              <p className="font-medium text-gray-900 dark:text-white">Interactive Dashboard</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">View live charts</p>
            </div>
          </button>

          <button className="flex items-center space-x-3 p-4 border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <div className="w-10 h-10 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center">
              <Map className="text-green-600" size={20} />
            </div>
            <div className="text-left">
              <p className="font-medium text-gray-900 dark:text-white">GIS Heatmap</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">Spatial visualization</p>
            </div>
          </button>

          <button className="flex items-center space-x-3 p-4 border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <div className="w-10 h-10 bg-red-100 dark:bg-red-900/20 rounded-lg flex items-center justify-center">
              <FileText className="text-red-600" size={20} />
            </div>
            <div className="text-left">
              <p className="font-medium text-gray-900 dark:text-white">PDF Report</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">Generate summary</p>
            </div>
          </button>

          <button className="flex items-center space-x-3 p-4 border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/20 rounded-lg flex items-center justify-center">
              <Download className="text-purple-600" size={20} />
            </div>
            <div className="text-left">
              <p className="font-medium text-gray-900 dark:text-white">Excel Export</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">Download data</p>
            </div>
          </button>
        </div>
      </motion.div>

      {/* Results Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700"
      >
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Processing Results</h3>
            <div className="flex items-center space-x-2">
              <button 
                className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm flex items-center space-x-2"
                disabled={selectedResults.length === 0}
              >
                <Download size={16} />
                <span>Export Selected ({selectedResults.length})</span>
              </button>
              <button className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-sm flex items-center space-x-2">
                <Share size={16} />
                <span>Share</span>
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
                <th className="text-left py-3 px-6 text-sm font-medium text-gray-600 dark:text-gray-400">
                  <input 
                    type="checkbox" 
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedResults(results.map(r => r.id));
                      } else {
                        setSelectedResults([]);
                      }
                    }}
                  />
                </th>
                <th className="text-left py-3 px-6 text-sm font-medium text-gray-600 dark:text-gray-400">Name</th>
                <th className="text-left py-3 px-6 text-sm font-medium text-gray-600 dark:text-gray-400">Type</th>
                <th className="text-left py-3 px-6 text-sm font-medium text-gray-600 dark:text-gray-400">Date</th>
                <th className="text-left py-3 px-6 text-sm font-medium text-gray-600 dark:text-gray-400">Status</th>
                <th className="text-left py-3 px-6 text-sm font-medium text-gray-600 dark:text-gray-400">Actions</th>
              </tr>
            </thead>
            <tbody>
              {results.map((result, index) => (
                <motion.tr
                  key={result.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50"
                >
                  <td className="py-4 px-6">
                    <input 
                      type="checkbox" 
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      checked={selectedResults.includes(result.id)}
                      onChange={() => toggleSelection(result.id)}
                    />
                  </td>
                  <td className="py-4 px-6">
                    <p className="font-medium text-gray-900 dark:text-white">{result.name}</p>
                  </td>
                  <td className="py-4 px-6">
                    <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-400 rounded-full text-xs font-medium">
                      {result.type}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-sm text-gray-600 dark:text-gray-400">{result.date}</td>
                  <td className="py-4 px-6">
                    <span className="px-2 py-1 bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400 rounded-full text-xs font-medium">
                      {result.status}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-2">
                      <button className="text-blue-600 hover:text-blue-800 text-sm">View</button>
                      <button className="text-gray-600 hover:text-gray-800 text-sm">Download</button>
                      <button className="text-gray-600 hover:text-gray-800 text-sm">Share</button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Summary Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6"
        >
          <h4 className="font-medium text-gray-900 dark:text-white mb-2">Total Results</h4>
          <p className="text-3xl font-bold text-blue-600 mb-1">247</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">Processed datasets</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6"
        >
          <h4 className="font-medium text-gray-900 dark:text-white mb-2">Storage Used</h4>
          <p className="text-3xl font-bold text-green-600 mb-1">2.4 GB</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">Of 50 GB available</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6"
        >
          <h4 className="font-medium text-gray-900 dark:text-white mb-2">Last Export</h4>
          <p className="text-3xl font-bold text-purple-600 mb-1">2h ago</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">Monthly report.pdf</p>
        </motion.div>
      </div>
    </div>
  );
};

export default Output;