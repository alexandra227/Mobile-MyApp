import React from 'react';
import { TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SalesOverview = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-lg p-4 h-full">
      <div className="flex items-center gap-4 mb-2">
        <h2 className="text-2xl font-bold text-gray-900">Sales Overview</h2>
      </div>

      <p className="text-gray-500 text-sm mb-3">Sale overview of <span className="font-semibold">today</span></p>

      <div className="mb-4 bg-gray-50 p-4 rounded-lg shadow-lg">
        <h3 className="text-gray-900 font-semibold mb-3">Total Sales ₱  15,689.00</h3>
        
        {/* Chart placeholders - bars */}
        <div className="space-y-4 mb-6">
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-gray-600 w-16">Branch 1</span>
            <div className="flex-1">
              <div className="h-8 bg-green-400 rounded" style={{ width: '70%' }}></div>
            </div>
            <span className="text-sm font-semibold text-green-600">₱ 9,165.00</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-gray-600 w-16">Branch 2</span>
            <div className="flex-1">
              <div className="h-8 bg-orange-400 rounded" style={{ width: '40%' }}></div>
            </div>
            <span className="text-sm font-semibold text-orange-600">₱ 6,524.00</span>
          </div>
        </div>

        <hr className="my-3 border-gray-300" />

        <div className="space-y-3">
          <p className="text-sm text-gray-600">
            <span className="font-semibold">Branch Item Highest Sale:</span>
          </p>
          <p className="text-sm text-gray-600">Transactions from Branch 1: 112</p>
          <p className="text-sm text-gray-600">Transactions from Branch 2: 65</p>
        </div>
      </div>

      <button 
        onClick={() => navigate('/reports')}
        className="mt-4 text-green-600 hover:text-green-700 text-sm font-medium"
      >
        Go to Reports Page for more information
      </button>
    </div>
  );
};

export default SalesOverview;
