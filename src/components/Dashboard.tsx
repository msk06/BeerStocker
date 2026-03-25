import React from "react";
import { TrendingUp, Package, AlertTriangle, ShoppingCart, ArrowRight } from "lucide-react";
import { cn } from "@/src/lib/utils";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', sales: 4000, stock: 2400 },
  { name: 'Tue', sales: 3000, stock: 1398 },
  { name: 'Wed', sales: 2000, stock: 9800 },
  { name: 'Thu', sales: 2780, stock: 3908 },
  { name: 'Fri', sales: 1890, stock: 4800 },
  { name: 'Sat', sales: 2390, stock: 3800 },
  { name: 'Sun', sales: 3490, stock: 4300 },
];

export default function Dashboard() {
  const stats = [
    { label: "Total Products", value: "48", icon: Package, color: "bg-blue-500/10 text-blue-500" },
    { label: "Low Stock Items", value: "12", icon: AlertTriangle, color: "bg-amber-500/10 text-amber-500" },
    { label: "Weekly Sales", value: "£4,290", icon: TrendingUp, color: "bg-green-500/10 text-green-500" },
    { label: "Pending Orders", value: "3", icon: ShoppingCart, color: "bg-purple-500/10 text-purple-500" },
  ];

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white p-6 rounded-2xl border border-[#E5E5E5] shadow-sm hover:shadow-md transition-shadow duration-200">
            <div className="flex items-center justify-between mb-4">
              <div className={cn("p-3 rounded-xl", stat.color)}>
                <stat.icon className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-green-500">+12%</span>
            </div>
            <p className="text-sm font-medium text-[#141414]/40 mb-1">{stat.label}</p>
            <h3 className="text-2xl font-bold tracking-tight">{stat.value}</h3>
          </div>
        ))}
      </div>

      {/* Charts & Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sales Chart */}
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-[#E5E5E5] shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-bold tracking-tight">Sales Overview</h3>
              <p className="text-sm text-[#141414]/40">Weekly performance vs stock levels</p>
            </div>
            <select className="bg-[#F5F5F4] border-none rounded-lg px-3 py-2 text-xs font-bold uppercase tracking-widest text-[#141414]/60">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#D97706" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#D97706" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E5E5" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#141414', opacity: 0.4 }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#141414', opacity: 0.4 }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#141414', 
                    border: 'none', 
                    borderRadius: '12px',
                    color: '#fff'
                  }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="sales" 
                  stroke="#D97706" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorSales)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Low Stock List */}
        <div className="bg-white p-8 rounded-2xl border border-[#E5E5E5] shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold tracking-tight">Low Stock</h3>
            <button className="text-xs font-bold uppercase tracking-widest text-[#D97706] hover:underline">
              View All
            </button>
          </div>

          <div className="flex-1 space-y-6">
            {[
              { name: "Peroni Nastro Azzurro", stock: "4 packs", status: "Critical", color: "text-red-500" },
              { name: "BrewDog Punk IPA", stock: "12 packs", status: "Low", color: "text-amber-500" },
              { name: "Guinness Draught", stock: "8 packs", status: "Critical", color: "text-red-500" },
              { name: "Stella Artois", stock: "15 packs", status: "Low", color: "text-amber-500" },
            ].map((item) => (
              <div key={item.name} className="flex items-center justify-between group cursor-pointer">
                <div>
                  <p className="text-sm font-bold mb-1 group-hover:text-[#D97706] transition-colors">{item.name}</p>
                  <p className="text-xs text-[#141414]/40">{item.stock} remaining</p>
                </div>
                <div className={cn("text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-md bg-opacity-10", item.color.replace('text', 'bg'))}>
                  <span className={item.color}>{item.status}</span>
                </div>
              </div>
            ))}
          </div>

          <button className="mt-8 w-full bg-[#141414] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#141414]/90 transition-all">
            Generate Order List
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
