import React, { useState } from "react";
import { Search, Save, AlertCircle, CheckCircle2, Calculator } from "lucide-react";
import { cn } from "@/src/lib/utils";
import { motion, AnimatePresence } from "motion/react";

interface ProductEntry {
  id: string;
  name: string;
  brand: string;
  onHand: number;
  weeklySales: number;
  suggestedOrder: number;
}

const mockProducts: ProductEntry[] = [
  { id: "1", name: "Peroni Nastro Azzurro", brand: "Peroni", onHand: 4, weeklySales: 12, suggestedOrder: 20 },
  { id: "2", name: "BrewDog Punk IPA", brand: "BrewDog", onHand: 12, weeklySales: 18, suggestedOrder: 24 },
  { id: "3", name: "Guinness Draught", brand: "Guinness", onHand: 8, weeklySales: 15, suggestedOrder: 22 },
  { id: "4", name: "Stella Artois", brand: "Stella Artois", onHand: 15, weeklySales: 20, suggestedOrder: 25 },
  { id: "5", name: "Corona Extra", brand: "Corona", onHand: 20, weeklySales: 25, suggestedOrder: 30 },
];

export default function InventoryEntry() {
  const [entries, setEntries] = useState<ProductEntry[]>(mockProducts);
  const [searchTerm, setSearchTerm] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleInputChange = (id: string, field: 'onHand' | 'weeklySales', value: string) => {
    const numValue = parseInt(value) || 0;
    setEntries(prev => prev.map(entry => {
      if (entry.id === id) {
        const updated = { ...entry, [field]: numValue };
        // Simple projection logic: Target = 2 weeks of sales. Order = Target - OnHand
        const target = updated.weeklySales * 2;
        updated.suggestedOrder = Math.max(0, target - updated.onHand);
        return updated;
      }
      return entry;
    }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSaving(false);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const filteredEntries = entries.filter(e => 
    e.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.brand.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="flex items-center justify-between">
        <div className="relative w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#141414]/20" />
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border border-[#E5E5E5] rounded-xl pl-12 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#D97706]/20 focus:border-[#D97706] transition-all"
          />
        </div>

        <div className="flex items-center gap-4">
          <div className="text-xs font-bold uppercase tracking-widest text-[#141414]/40 flex items-center gap-2">
            <Calculator className="w-4 h-4" />
            Projection: 2 Weeks Sales
          </div>
          <button
            onClick={handleSave}
            disabled={isSaving}
            className={cn(
              "bg-[#141414] text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-[#141414]/90 transition-all disabled:opacity-50",
              showSuccess && "bg-green-500 hover:bg-green-600"
            )}
          >
            {isSaving ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : showSuccess ? (
              <CheckCircle2 className="w-5 h-5" />
            ) : (
              <Save className="w-5 h-5" />
            )}
            {isSaving ? "Saving..." : showSuccess ? "Saved!" : "Save Records"}
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-[#E5E5E5] shadow-sm overflow-hidden">
        <div className="grid grid-cols-12 gap-4 px-8 py-4 bg-[#F5F5F4] border-b border-[#E5E5E5]">
          <div className="col-span-5 text-[10px] font-bold uppercase tracking-widest text-[#141414]/40">Product</div>
          <div className="col-span-2 text-[10px] font-bold uppercase tracking-widest text-[#141414]/40 text-center">On Hand</div>
          <div className="col-span-2 text-[10px] font-bold uppercase tracking-widest text-[#141414]/40 text-center">Weekly Sales</div>
          <div className="col-span-3 text-[10px] font-bold uppercase tracking-widest text-[#141414]/40 text-right">Suggested Order</div>
        </div>

        <div className="divide-y divide-[#E5E5E5]">
          <AnimatePresence mode="popLayout">
            {filteredEntries.map((entry) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                key={entry.id}
                className="grid grid-cols-12 gap-4 px-8 py-6 items-center hover:bg-[#F5F5F4]/50 transition-colors group"
              >
                <div className="col-span-5">
                  <p className="font-bold text-[#141414] group-hover:text-[#D97706] transition-colors">{entry.name}</p>
                  <p className="text-xs text-[#141414]/40">{entry.brand}</p>
                </div>
                
                <div className="col-span-2 flex justify-center">
                  <input
                    type="number"
                    value={entry.onHand}
                    onChange={(e) => handleInputChange(entry.id, 'onHand', e.target.value)}
                    className="w-20 bg-[#F5F5F4] border-none rounded-lg px-3 py-2 text-center font-mono font-bold focus:ring-2 focus:ring-[#D97706]/20"
                  />
                </div>

                <div className="col-span-2 flex justify-center">
                  <input
                    type="number"
                    value={entry.weeklySales}
                    onChange={(e) => handleInputChange(entry.id, 'weeklySales', e.target.value)}
                    className="w-20 bg-[#F5F5F4] border-none rounded-lg px-3 py-2 text-center font-mono font-bold focus:ring-2 focus:ring-[#D97706]/20"
                  />
                </div>

                <div className="col-span-3 text-right">
                  <div className={cn(
                    "inline-flex items-center gap-2 px-4 py-2 rounded-xl font-mono font-bold",
                    entry.suggestedOrder > 0 
                      ? "bg-[#D97706]/10 text-[#D97706]" 
                      : "bg-green-500/10 text-green-600"
                  )}>
                    {entry.suggestedOrder > 0 ? (
                      <>
                        <AlertCircle className="w-4 h-4" />
                        Order {entry.suggestedOrder}
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        Stock OK
                      </>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
