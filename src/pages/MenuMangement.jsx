import React from "react";
import MenuListTab from "../components/tabs/MenuListTab";

export default function MenuListPage() {
  return (
    <div className="flex-1 flex flex-col bg-gray-100 overflow-auto">
      <div className="p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Menu Management
        </h1>

        <div className="bg-white rounded-xl shadow-sm p-6">
          {/* Menu Content */}
          <MenuListTab />
        </div>
      </div>
    </div>
  );
}
