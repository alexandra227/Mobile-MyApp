import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardLayout from './components/DashboardLayout';
import InventoryManagement from './pages/Inventory';
import Reports from './pages/Reports';
import LogManagement from './pages/LogsandRecords';
import MenuManagement from './pages/MenuMangement';
import ChatRoom from './pages/ChatRoom';
import BranchandEmployees from './pages/BranchandEmployees';
import Settings from './pages/Settings';
import Login from './pages/Login';
import './App.css';


function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  const checkAuth = () => {
    const token = localStorage.getItem('token');
    const roleId = localStorage.getItem('role_id');
    
    console.log('🔍 Checking auth - Token:', !!token, 'RoleId:', roleId);
    
    if (token && (roleId === '3' || roleId === 3)) {
      setIsAuthenticated(true);
      console.log('✅ Authenticated');
    } else {
      setIsAuthenticated(false);
      console.log('❌ Not authenticated');
    }
    setLoading(false);
  };

  useEffect(() => {
    checkAuth();
  }, []);

  // Re-check auth whenever location changes (after navigation)
  useEffect(() => {
    checkAuth();
  }, [location]);

  if (loading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }

  // If not authenticated, show login page
  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="*" element={<Login />} />
      </Routes>
    );
  }

  // If authenticated, show dashboard with header and sidebar
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header - automatically included on all pages */}
        <Header />

        {/* Page Content */}
        <Routes>
          <Route path="/" element={<DashboardLayout />} />
          <Route path="/inventory" element={<InventoryManagement />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/logs" element={<LogManagement />} />
          <Route path="/menu" element={<MenuManagement />} />
          <Route path="/chat" element={<ChatRoom />} />
          <Route path="/employees" element={<BranchandEmployees />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </div>
  );
}


export default App;
