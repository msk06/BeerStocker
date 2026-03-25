/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import Layout from "./components/Layout";
import Dashboard from "./components/Dashboard";
import InventoryEntry from "./components/InventoryEntry";
import Catalogue from "./components/Catalogue";
import { Toaster } from "sonner";

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <Dashboard />;
      case "inventory":
        return <InventoryEntry />;
      case "catalogue":
        return <Catalogue />;
      case "settings":
        return (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
            <div className="w-16 h-16 bg-[#F5F5F4] rounded-full flex items-center justify-center">
              <span className="text-2xl">⚙️</span>
            </div>
            <h3 className="text-xl font-bold">Settings</h3>
            <p className="text-[#141414]/40 max-w-xs">
              Configure your inventory preferences, safety stock levels, and account details.
            </p>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <>
      <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
        {renderContent()}
      </Layout>
      <Toaster position="top-right" richColors />
    </>
  );
}
