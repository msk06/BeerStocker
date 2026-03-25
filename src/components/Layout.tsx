import React from "react";
import { Beer, LayoutDashboard, Package, ShoppingCart, Settings } from "lucide-react";
import { cn } from "@/src/lib/utils";

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Layout({ children, activeTab, setActiveTab }: LayoutProps) {
  const tabs = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "inventory", label: "Inventory Entry", icon: ShoppingCart },
    { id: "catalogue", label: "Catalogue", icon: Package },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="flex min-h-screen bg-[#F5F5F4]">
      {/* Sidebar */}
      <aside className="w-64 border-r border-[#E5E5E5] bg-white flex flex-col">
        <div className="p-6 flex items-center gap-3 border-bottom border-[#E5E5E5]">
          <div className="w-10 h-10 bg-[#141414] rounded-lg flex items-center justify-center">
            <Beer className="text-white w-6 h-6" />
          </div>
          <h1 className="font-bold text-xl tracking-tight">BeerStock</h1>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200",
                activeTab === tab.id
                  ? "bg-[#141414] text-white shadow-lg"
                  : "text-[#141414]/60 hover:bg-[#141414]/5"
              )}
            >
              <tab.icon className="w-5 h-5" />
              <span className="font-medium">{tab.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-[#E5E5E5]">
          <div className="flex items-center gap-3 px-4 py-3">
            <div className="w-8 h-8 bg-[#D97706] rounded-full flex items-center justify-center text-white text-xs font-bold">
              SK
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate">Sonnet Khan</p>
              <p className="text-xs text-[#141414]/40 truncate">Admin</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 border-b border-[#E5E5E5] bg-white flex items-center justify-between px-8">
          <h2 className="text-sm font-bold uppercase tracking-widest text-[#141414]/40">
            {tabs.find(t => t.id === activeTab)?.label}
          </h2>
          <div className="flex items-center gap-4">
            <div className="text-xs font-mono text-[#141414]/40">
              {new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
