import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const InventoryOverview = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('branch1');

  const items = [
    { name: 'Item Name', stock: 'Stock' },
    { name: 'Item Name', stock: 'Stock' },
    { name: 'Item Name', stock: 'Stock' },
    { name: 'Item Name', stock: 'Stock' },
  ];

  return (
    <div className="bg-white rounded-lg p-4 h-full">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Inventory Overview</h2>

      {/* Branch Tabs */}
      <div className="flex gap-0 mb-4 pb-3 pr-3 border-b-2 border-gray-300">
        <button
          onClick={() => setActiveTab('branch1')}
          className={`px-4 py-2 font-semibold mr-4 ${
            activeTab === 'branch1'
              ? 'bg-green-700 text-white px-6 py-2 rounded'
              : 'text-gray-700 hover:text-gray-900'
          }`}
        >
          Branch 1
        </button>
        <button
          onClick={() => setActiveTab('branch2')}
          className={`px-3 py-2 font-semibold ${
            activeTab === 'branch2'
              ? 'bg-green-700 text-white px-6 py-2 rounded'
              : 'text-gray-700 hover:text-gray-900'
          }`}
        >
          Branch 2
        </button>
      </div>

      <div className="grid grid-cols-2 gap-0">
    
        <div className="col-span-2 border-gray-300"></div>

        {/* Items */}
        {items.map((item, index) => (
          <React.Fragment key={index}>
            <div className="text-sm text-gray-700 py-2 pr-4 border-r-2 border-gray-300">{item.name}</div>
            <div className="text-sm text-gray-700 py-2 pl-4">{item.stock}</div>
          </React.Fragment>
        ))}
      </div>

      <button 
        onClick={() => navigate('/inventory')}
        className="mt-6 text-green-700 hover:text-green-800 text-sm font-medium"
      >
        Go to Inventory Page to view status
      </button>
    </div>
  );
};

export default InventoryOverview;
