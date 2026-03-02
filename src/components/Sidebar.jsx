import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, BarChart3, Package, Utensils, CreditCard, MessageSquare, Users, FileText, Settings, LogOut, Loader } from 'lucide-react';
import logo from '../assets/logo.png';

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { icon: BarChart3, label: 'Reports', path: '/reports' },
    { icon: Package, label: 'Inventory', path: '/inventory' },
    { icon: Utensils, label: 'Menu Management', path: '/menu' },
    { icon: MessageSquare, label: 'Chat Room', path: '/chat' },
    { icon: Users, label: 'Branch and Employees', path: '/employees' },
    { icon: FileText, label: 'Logs and Records', path: '/logs' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  const onLogout = async () => {
    setIsLoggingOut(true);
    // Simulate brief processing time
    await new Promise(resolve => setTimeout(resolve, 1000));
    localStorage.removeItem('token');
    localStorage.removeItem('role_id');
    navigate('/login', { replace: true });
  };

  return (
    <div className="w-64 bg-white text-gray-800 flex flex-col h-screen shadow-lg">
      {/* Logo */}
      <div className="p-2 border-b border-gray-200 flex items-center justify-center">
        <img 
          src={logo} 
          alt="Food Paradise" 
          className="h-20 w-auto object-contain" 
        />
      </div>

      {/* Menu Items */}
      <nav className="flex-1 py-2 px-3">
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          const showBorder = index === 1 || index === 4 || index === 7;
          const isActive = location.pathname === item.path;

          return (
            <div key={index}>
              <button
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center px-4 py-3 rounded-lg cursor-pointer transition-all duration-200 ${
                  isActive
                    ? 'bg-green-100 font-semibold text-green-700 shadow-inner'
                    : 'hover:bg-green-50'
                }`}
              >
                <Icon className="w-5 h-5 mr-3" />
                <span>{item.label}</span>
              </button>
              {showBorder && <div className="border-t border-gray-200 my-2" />}
            </div>
          );
        })}
      </nav>

      {/* Bottom Menu */}
      <div className="px-3 py-1 border-gray-200">
        <button
          onClick={onLogout}
          disabled={isLoggingOut}
          className="w-full flex items-center px-4 py-3 rounded-lg cursor-pointer transition-all duration-200 
          hover:bg-red-50 hover:text-red-700 text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoggingOut ? (
            <Loader className="w-5 h-5 mr-3 animate-spin" />
          ) : (
            <LogOut className="w-5 h-5 mr-3" />
          )}
          <span className="text-sm">{isLoggingOut ? 'Logging out...' : 'Logout'}</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;