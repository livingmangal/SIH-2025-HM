import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Clock, AlertTriangle, Settings, Play, Pause } from 'lucide-react';

interface ProcessingStep {
  id: string;
  name: string;
  status: 'completed' | 'active' | 'pending' | 'error';
  progress: number;
  duration: string;
  description: string;
}

const Processing: React.FC = () => {
  const [isProcessing, setIsProcessing] = useState(false);

  const processingSteps: ProcessingStep[] = [
    {
      id: 'validation',
      name: 'Data Validation',
      status: 'completed',
      progress: 100,
      duration: '2.3s',
      description: 'Validating input data for completeness and accuracy'
    },
    {
      id: 'feedback',
      name: 'User Feedback & Corrections',
      status: 'active',
      progress: 65,
      duration: '8.7s',
      description: 'Processing user feedback and applying corrections'
    },
    {
      id: 'parameters',
      name: 'Parameter Selection',
      status: 'pending',
      progress: 0,
      duration: '—',
      description: 'Selecting optimal parameters for computation'
    },
    {
      id: 'computation',
      name: 'Computation Engine',
      status: 'pending',
      progress: 0,
      duration: '—',
      description: 'Running core contamination calculations'
    },
    {
      id: 'calculations',
      name: 'HR, HC, MI, DC Calculations',
      status: 'pending',
      progress: 0,
      duration: '—',
      description: 'Computing Health Risk, Heavy Contamination, Microbial Index, and Dissolved Compounds'
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="text-green-500" size={20} />;
      case 'active':
        return <Clock className="text-blue-500 animate-spin" size={20} />;
      case 'error':
        return <AlertTriangle className="text-red-500" size={20} />;
      default:
        return <div className="w-5 h-5 border-2 border-gray-300 rounded-full" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500';
      case 'active':
        return 'bg-blue-500';
      case 'error':
        return 'bg-red-500';
      default:
        return 'bg-gray-300';
    }
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Data Processing</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Monitor the contamination data processing pipeline
        </p>
      </motion.div>

      {/* Processing Controls */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6"
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Processing Controls</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Manage the data processing pipeline
            </p>
          </div>
          <div className="flex space-x-3">
            <button
              onClick={() => setIsProcessing(!isProcessing)}
              className={`px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors ${
                isProcessing
                  ? 'bg-red-600 hover:bg-red-700 text-white'
                  : 'bg-green-600 hover:bg-green-700 text-white'
              }`}
            >
              {isProcessing ? <Pause size={16} /> : <Play size={16} />}
              <span>{isProcessing ? 'Pause' : 'Start'} Processing</span>
            </button>
            <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center space-x-2">
              <Settings size={16} />
              <span>Configure</span>
            </button>
          </div>
        </div>
      </motion.div>

      {/* Processing Pipeline */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6"
      >
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Processing Pipeline</h3>
        
        <div className="space-y-6">
          {processingSteps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              <div className="flex items-center space-x-4">
                <div className="flex-shrink-0">
                  {getStatusIcon(step.status)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                      {step.name}
                    </h4>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {step.duration}
                      </span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        step.status === 'completed' ? 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400' :
                        step.status === 'active' ? 'bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-400' :
                        step.status === 'error' ? 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-400' :
                        'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-400'
                      }`}>
                        {step.status === 'active' ? 'Processing' : step.status}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    {step.description}
                  </p>
                  
                  {step.progress > 0 && (
                    <div className="mt-2">
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <motion.div
                          className={`h-2 rounded-full ${getStatusColor(step.status)}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${step.progress}%` }}
                          transition={{ duration: 0.5, delay: index * 0.1 }}
                        />
                      </div>
                      <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
                        <span>{step.progress}% complete</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Connection Line */}
              {index < processingSteps.length - 1 && (
                <div className="absolute left-2.5 top-6 w-px h-8 bg-gray-300 dark:bg-gray-600" />
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Processing Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Processing Speed</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">127.3</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">samples/minute</p>
            </div>
            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center">
              <Settings className="text-blue-600" size={24} />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">CPU Usage</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">68%</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">of available resources</p>
            </div>
            <div className="w-16 h-16 bg-orange-100 dark:bg-orange-900/20 rounded-full flex items-center justify-center">
              <Clock className="text-orange-600" size={24} />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Queue Length</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">23</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">pending jobs</p>
            </div>
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
              <CheckCircle className="text-green-600" size={24} />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Processing;