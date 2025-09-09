import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Home, 
  Upload, 
  Settings, 
  BarChart3, 
  FileText, 
  Cog,
  ChevronRight
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface SidebarProps {
  isOpen: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen }) => {
  const { user } = useAuth();

  const menuItems = [
    { icon: Home, label: 'Dashboard', path: '/', role: ['admin', 'analyst'] },
    { icon: Upload, label: 'Input', path: '/input', role: ['admin', 'analyst'] },
    { icon: Settings, label: 'Processing', path: '/processing', role: ['admin'] },
    { icon: BarChart3, label: 'Output', path: '/output', role: ['admin', 'analyst'] },
    { icon: FileText, label: 'Reports', path: '/reports', role: ['admin', 'analyst'] },
    { icon: Cog, label: 'Settings', path: '/settings', role: ['admin'] },
  ];

  const filteredItems = menuItems.filter(item => 
    user?.role && item.role.includes(user.role)
  );

  return (
    <motion.aside
      initial={false}
      animate={{ width: isOpen ? 256 : 64 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="fixed left-0 top-16 h-[calc(100vh-4rem)] bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 z-40"
    >
      <nav className="h-full py-6">
        <div className="space-y-2 px-3">
          {filteredItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center px-3 py-3 rounded-lg transition-all duration-200 group ${
                  isActive
                    ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 border-r-2 border-blue-600'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                }`
              }
            >
              <item.icon size={20} className="flex-shrink-0" />
              
              <motion.div
                initial={false}
                animate={{ 
                  opacity: isOpen ? 1 : 0,
                  width: isOpen ? 'auto' : 0
                }}
                transition={{ duration: 0.2 }}
                className="ml-3 overflow-hidden"
              >
                <span className="font-medium whitespace-nowrap">{item.label}</span>
              </motion.div>

              {isOpen && (
                <ChevronRight 
                  size={16} 
                  className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity" 
                />
              )}
            </NavLink>
          ))}
        </div>

        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="absolute bottom-6 left-3 right-3"
          >
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg p-4 text-white">
              <h3 className="font-semibold text-sm">System Status</h3>
              <p className="text-xs opacity-90 mt-1">All systems operational</p>
              <div className="mt-2">
                <div className="w-full bg-blue-500 rounded-full h-1">
                  <div className="bg-white h-1 rounded-full w-3/4"></div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </nav>
    </motion.aside>
  );
};

export default Sidebar;