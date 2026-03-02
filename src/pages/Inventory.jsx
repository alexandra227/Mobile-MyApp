import { useState } from "react";
import InventoryTab from "../components/tabs/InventoryTab";

export default function MenuListPage() {
  return (
    <div className="flex-1 flex flex-col bg-gray-100 overflow-hidden">
      <div className="p-6 h-screen overflow-y-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Inventory Management
        </h1>

        <div className="bg-white rounded-xl shadow-sm p-6">
          {/* Tab Content */}
          <InventoryTab />
        </div>
      </div>
    </div>
  );
}
