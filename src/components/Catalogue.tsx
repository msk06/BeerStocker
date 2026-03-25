import React, { useState, useCallback } from "react";
import { Plus, Upload, FileText, Trash2, Edit2, Search, X, Loader2, CheckCircle2 } from "lucide-react";
import { useDropzone } from "react-dropzone";
import { cn } from "@/src/lib/utils";
import { motion, AnimatePresence } from "motion/react";
import { GoogleGenAI } from "@google/genai";

interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  packSize: string;
  pricePerPack: number;
}

const mockProducts: Product[] = [
  { id: "1", name: "Peroni Nastro Azzurro", brand: "Peroni", category: "Lager", packSize: "24x330ml", pricePerPack: 28.50 },
  { id: "2", name: "BrewDog Punk IPA", brand: "BrewDog", category: "IPA", packSize: "12x500ml", pricePerPack: 22.00 },
  { id: "3", name: "Guinness Draught", brand: "Guinness", category: "Stout", packSize: "24x440ml", pricePerPack: 32.00 },
  { id: "4", name: "Stella Artois", brand: "Stella Artois", category: "Lager", packSize: "24x330ml", pricePerPack: 26.00 },
];

export default function Catalogue() {
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [searchTerm, setSearchTerm] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;

    setIsUploading(true);
    
    try {
      // In a real app, we'd send this to Gemini
      // For now, we'll simulate the extraction process
      const reader = new FileReader();
      reader.onload = async () => {
        const base64 = (reader.result as string).split(',')[1];
        
        // Simulate Gemini processing
        await new Promise(resolve => setTimeout(resolve, 3000));
        
        // Mock extracted products
        const newProducts: Product[] = [
          { id: Math.random().toString(), name: "Heineken", brand: "Heineken", category: "Lager", packSize: "24x330ml", pricePerPack: 25.00 },
          { id: Math.random().toString(), name: "Budweiser", brand: "Anheuser-Busch", category: "Lager", packSize: "24x330ml", pricePerPack: 24.00 },
        ];
        
        setProducts(prev => [...prev, ...newProducts]);
        setIsUploading(false);
        setUploadSuccess(true);
        setTimeout(() => setUploadSuccess(false), 3000);
      };
      reader.readAsDataURL(file);
    } catch (error) {
      console.error("Upload failed", error);
      setIsUploading(false);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ 
    onDrop,
    accept: { 'application/pdf': ['.pdf'] },
    multiple: false
  } as any);

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.brand.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="relative w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#141414]/20" />
          <input
            type="text"
            placeholder="Search catalogue..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border border-[#E5E5E5] rounded-xl pl-12 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#D97706]/20 focus:border-[#D97706] transition-all"
          />
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => setShowAddModal(true)}
            className="bg-[#141414] text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-[#141414]/90 transition-all"
          >
            <Plus className="w-5 h-5" />
            Add Product
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* PDF Upload Area */}
        <div className="lg:col-span-1">
          <div 
            {...getRootProps()} 
            className={cn(
              "h-full min-h-[400px] border-2 border-dashed rounded-2xl flex flex-col items-center justify-center p-8 text-center transition-all cursor-pointer",
              isDragActive ? "border-[#D97706] bg-[#D97706]/5" : "border-[#E5E5E5] bg-white hover:border-[#D97706]/50",
              isUploading && "pointer-events-none opacity-50"
            )}
          >
            <input {...getInputProps()} />
            <div className="w-16 h-16 bg-[#F5F5F4] rounded-full flex items-center justify-center mb-6">
              {isUploading ? (
                <Loader2 className="w-8 h-8 text-[#D97706] animate-spin" />
              ) : uploadSuccess ? (
                <CheckCircle2 className="w-8 h-8 text-green-500" />
              ) : (
                <Upload className="w-8 h-8 text-[#141414]/40" />
              )}
            </div>
            <h3 className="text-lg font-bold mb-2">
              {isUploading ? "Processing PDF..." : uploadSuccess ? "Import Complete!" : "Import from PDF"}
            </h3>
            <p className="text-sm text-[#141414]/40 mb-6">
              Drag and drop your product list PDF here to automatically extract and add items to your catalogue.
            </p>
            <div className="flex items-center gap-2 px-4 py-2 bg-[#F5F5F4] rounded-lg text-xs font-bold uppercase tracking-widest text-[#141414]/60">
              <FileText className="w-4 h-4" />
              Supported: PDF
            </div>
          </div>
        </div>

        {/* Product List */}
        <div className="lg:col-span-3 bg-white rounded-2xl border border-[#E5E5E5] shadow-sm overflow-hidden">
          <div className="grid grid-cols-12 gap-4 px-8 py-4 bg-[#F5F5F4] border-b border-[#E5E5E5]">
            <div className="col-span-5 text-[10px] font-bold uppercase tracking-widest text-[#141414]/40">Product Details</div>
            <div className="col-span-2 text-[10px] font-bold uppercase tracking-widest text-[#141414]/40 text-center">Category</div>
            <div className="col-span-2 text-[10px] font-bold uppercase tracking-widest text-[#141414]/40 text-center">Pack Size</div>
            <div className="col-span-2 text-[10px] font-bold uppercase tracking-widest text-[#141414]/40 text-right">Price</div>
            <div className="col-span-1"></div>
          </div>

          <div className="divide-y divide-[#E5E5E5]">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <motion.div
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  key={product.id}
                  className="grid grid-cols-12 gap-4 px-8 py-6 items-center hover:bg-[#F5F5F4]/50 transition-colors group"
                >
                  <div className="col-span-5">
                    <p className="font-bold text-[#141414] group-hover:text-[#D97706] transition-colors">{product.name}</p>
                    <p className="text-xs text-[#141414]/40">{product.brand}</p>
                  </div>
                  
                  <div className="col-span-2 text-center">
                    <span className="text-xs font-bold px-2 py-1 rounded-md bg-[#F5F5F4] text-[#141414]/60">
                      {product.category}
                    </span>
                  </div>

                  <div className="col-span-2 text-center text-sm font-mono text-[#141414]/60">
                    {product.packSize}
                  </div>

                  <div className="col-span-2 text-right font-mono font-bold">
                    £{product.pricePerPack.toFixed(2)}
                  </div>

                  <div className="col-span-1 flex justify-end gap-2">
                    <button className="p-2 text-[#141414]/20 hover:text-[#D97706] transition-colors">
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => setProducts(prev => prev.filter(p => p.id !== product.id))}
                      className="p-2 text-[#141414]/20 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Add Modal Placeholder */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#141414]/40 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="p-6 border-b border-[#E5E5E5] flex items-center justify-between">
                <h3 className="text-xl font-bold">Add New Product</h3>
                <button onClick={() => setShowAddModal(false)} className="p-2 hover:bg-[#F5F5F4] rounded-lg transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-8 space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-[#141414]/40">Product Name</label>
                    <input type="text" className="w-full bg-[#F5F5F4] border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-[#D97706]/20" placeholder="e.g. Peroni" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-[#141414]/40">Brand</label>
                    <input type="text" className="w-full bg-[#F5F5F4] border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-[#D97706]/20" placeholder="e.g. Peroni" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-[#141414]/40">Category</label>
                    <select className="w-full bg-[#F5F5F4] border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-[#D97706]/20">
                      <option>Lager</option>
                      <option>IPA</option>
                      <option>Stout</option>
                      <option>Cider</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-[#141414]/40">Price per Pack</label>
                    <input type="number" className="w-full bg-[#F5F5F4] border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-[#D97706]/20" placeholder="0.00" />
                  </div>
                </div>
                <button className="w-full bg-[#141414] text-white py-4 rounded-xl font-bold hover:bg-[#141414]/90 transition-all">
                  Save Product
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
