import React from 'react';
import StatCard from './Statcard';
import SalesOverview from './SalesOverview';
import InventoryOverview from './InventoryOverview';
import { TrendingUp, PhilippinePeso, Users, AlertCircle } from 'lucide-react';

const DashboardLayout = () => {
  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="p-6 bg-gray-100 h-screen overflow-y-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Dashboard</h1>
        <p className="text-gray-600 mb-8">Welcome back! Here's an overview key information across all branches for today.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            icon={PhilippinePeso}
            title="Total Sales Today"
            value="₱ 15,689.00"
            bgColor="bg-green-100"
            textColor="text-green-600"
          />
          <StatCard
            icon={TrendingUp}
            title="Total Transactions"
            value="177 orders"
            bgColor="bg-blue-100"
            textColor="text-blue-600"
          />
          <StatCard
            icon={Users}
            title="Employee Logins"
            value="23 Logins"
            bgColor="bg-yellow-100"
            textColor="text-yellow-600"
          />
          <StatCard
            icon={AlertCircle}
            title="Low Stock Items"
            value="6 items"
            bgColor="bg-red-100"
            textColor="text-red-600"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <SalesOverview />
          <InventoryOverview />
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
