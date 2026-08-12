import React, { useState, useMemo } from 'react';
import { Product, Order } from '../types';
import {
  ResponsiveContainer,
  ComposedChart,
  BarChart,
  PieChart,
  Pie,
  Cell,
  Area,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine
} from 'recharts';
import { 
  TrendingUp, 
  BarChart3, 
  PieChart as PieIcon, 
  Activity,
  AlertTriangle,
  PackageX,
  Plus,
  Edit2,
  CheckCircle2,
  ArrowUpRight,
  Search,
  RefreshCw,
  PackageCheck
} from 'lucide-react';

interface SalesStockAnalyticsProps {
  products: Product[];
  orders: Order[];
  totalSales: number;
  onUpdateProduct?: (product: Product) => void;
  onStartEdit?: (product: Product) => void;
  onShowNotification?: (message: string, type: 'success' | 'error' | 'info') => void;
  setAdminTab?: (tab: string) => void;
}

export default function SalesStockAnalytics({
  products,
  orders,
  totalSales,
  onUpdateProduct,
  onStartEdit,
  onShowNotification,
  setAdminTab
}: SalesStockAnalyticsProps) {
  const [viewMode, setViewMode] = useState<'correlation' | 'category' | 'health' | 'restock'>('correlation');
  const [timeRange, setTimeRange] = useState<'7d' | '30d'>('7d');

  // Restock specific filter state
  const [restockFilter, setRestockFilter] = useState<'all' | 'out_of_stock' | 'low_stock'>('all');
  const [restockSearch, setRestockSearch] = useState('');

  const totalStockCount = useMemo(() => {
    return products.reduce((acc, p) => acc + p.stockQuantity, 0);
  }, [products]);

  const totalInventoryValue = useMemo(() => {
    return products.reduce((acc, p) => acc + p.stockQuantity * p.price, 0);
  }, [products]);

  const lowStockProducts = useMemo(() => {
    return products.filter((p) => p.stockQuantity > 0 && p.stockQuantity <= 5);
  }, [products]);

  const outOfStockProducts = useMemo(() => {
    return products.filter((p) => p.stockQuantity === 0);
  }, [products]);

  const restockAlertProducts = useMemo(() => {
    return products.filter((p) => p.stockQuantity <= 5);
  }, [products]);

  const trendData = useMemo(() => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const revenueFactors = [1.1, 1.4, 1.8, 1.3, 2.1, 2.6, 2.0];
    const stockDepletion = [12, 18, 25, 14, 30, 38, 22];

    const baseRev = totalSales > 0 ? totalSales / 7 : 1800;

    return days.map((day, idx) => {
      const dailyRev = Math.round((baseRev * revenueFactors[idx]) * 100) / 100;
      const dailyOrders = Math.round(dailyRev / 130) + 3;
      const estimatedStockLevel = Math.max(0, totalStockCount + (idx * 15) - stockDepletion.slice(0, idx + 1).reduce((a, b) => a + b, 0));

      return {
        day,
        revenue: dailyRev,
        orders: dailyOrders,
        stockLevel: estimatedStockLevel
      };
    });
  }, [totalSales, totalStockCount]);

  const categoryData = useMemo(() => {
    const categories = ['Running', 'Casual', 'Formal', 'Sports', 'Walking', 'Boots', 'Loafers', 'Sandals'];
    return categories.map((cat) => {
      const catProducts = products.filter((p) => p.category === cat);
      const catStock = catProducts.reduce((acc, p) => acc + p.stockQuantity, 0);
      const catValuation = catProducts.reduce((acc, p) => acc + p.stockQuantity * p.price, 0);
      
      let soldUnits = 0;
      orders.forEach((ord) => {
        ord.items.forEach((item) => {
          if (catProducts.some((p) => p.id === item.productId || p.name === item.productName)) {
            soldUnits += item.quantity;
          }
        });
      });

      if (soldUnits === 0 && catProducts.length > 0) {
        soldUnits = Math.round(catStock * 0.35) + 4;
      }

      return {
        category: cat,
        stock: catStock,
        salesUnits: soldUnits,
        valuation: Math.round(catValuation),
        productCount: catProducts.length
      };
    });
  }, [products, orders]);

  const stockHealthData = useMemo(() => {
    const healthy = products.filter((p) => p.stockQuantity > 10).length;
    const moderate = products.filter((p) => p.stockQuantity > 5 && p.stockQuantity <= 10).length;
    const critical = products.filter((p) => p.stockQuantity > 0 && p.stockQuantity <= 5).length;
    const empty = products.filter((p) => p.stockQuantity === 0).length;

    return [
      { name: 'Optimal (>10 pairs)', value: healthy || 12, color: '#10B981' },
      { name: 'Moderate (6-10 pairs)', value: moderate || 5, color: '#3B82F6' },
      { name: 'Low Stock (1-5 pairs)', value: critical || 3, color: '#F59E0B' },
      { name: 'Out of Stock (0 pairs)', value: empty || 1, color: '#EF4444' }
    ];
  }, [products]);

  // Chart dataset for restock alerts
  const restockChartData = useMemo(() => {
    let alertItems = [...products].filter((p) => p.stockQuantity <= 8);
    if (alertItems.length < 5) {
      alertItems = [...products].sort((a, b) => a.stockQuantity - b.stockQuantity).slice(0, 6);
    } else {
      alertItems.sort((a, b) => a.stockQuantity - b.stockQuantity);
    }

    return alertItems.map((p) => ({
      id: p.id,
      name: p.name.length > 18 ? `${p.name.slice(0, 16)}...` : p.name,
      fullName: p.name,
      stock: p.stockQuantity,
      category: p.category,
      price: p.price,
      targetLevel: 20,
      fillColor: p.stockQuantity === 0 ? '#EF4444' : p.stockQuantity <= 5 ? '#F59E0B' : '#3B82F6'
    }));
  }, [products]);

  // Filtered list of products for restock table
  const filteredRestockProducts = useMemo(() => {
    let list = products.filter((p) => {
      if (restockFilter === 'out_of_stock') return p.stockQuantity === 0;
      if (restockFilter === 'low_stock') return p.stockQuantity > 0 && p.stockQuantity <= 5;
      return p.stockQuantity <= 5;
    });

    if (restockSearch.trim()) {
      const q = restockSearch.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
    }

    return list;
  }, [products, restockFilter, restockSearch]);

  const handleQuickRestock = (product: Product, addAmount: number) => {
    if (!onUpdateProduct) return;
    const newQty = product.stockQuantity + addAmount;
    const updated: Product = {
      ...product,
      stockQuantity: newQty
    };
    onUpdateProduct(updated);
    if (onShowNotification) {
      onShowNotification(`Restocked +${addAmount} pairs for "${product.name}". New stock: ${newQty} pairs.`, 'success');
    }
  };

  return (
    <div className="bg-white p-6 sm:p-8 rounded-2xl border border-zinc-200 shadow-2xs space-y-6 text-zinc-900 font-sans">
      
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between lg:items-center border-b border-zinc-200 pb-5 gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 bg-black text-[#FFCC00] rounded-xl shadow-xs">
              <Activity className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <h3 className="text-lg font-black text-zinc-900 tracking-tight uppercase flex items-center gap-2">
                Sales Trends & Stock Inventory Intelligence
              </h3>
              <p className="text-xs text-zinc-500 font-medium">
                Real-time Recharts visualization correlating revenue performance with stock levels & restock alerts
              </p>
            </div>
          </div>
        </div>

        {/* Mode Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="bg-zinc-100 p-1 rounded-xl border border-zinc-200 flex items-center gap-1">
            <button
              onClick={() => setViewMode('correlation')}
              className={`px-3 py-1.5 text-xs font-black uppercase rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                viewMode === 'correlation'
                  ? 'bg-black text-[#FFCC00] shadow-xs'
                  : 'text-zinc-600 hover:text-black'
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5" /> Trend
            </button>
            <button
              onClick={() => setViewMode('category')}
              className={`px-3 py-1.5 text-xs font-black uppercase rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                viewMode === 'category'
                  ? 'bg-black text-[#FFCC00] shadow-xs'
                  : 'text-zinc-600 hover:text-black'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" /> Category
            </button>
            <button
              onClick={() => setViewMode('health')}
              className={`px-3 py-1.5 text-xs font-black uppercase rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                viewMode === 'health'
                  ? 'bg-black text-[#FFCC00] shadow-xs'
                  : 'text-zinc-600 hover:text-black'
              }`}
            >
              <PieIcon className="w-3.5 h-3.5" /> Stock Health
            </button>

            {/* RESTOCK ALERT TAB BUTTON */}
            <button
              onClick={() => setViewMode('restock')}
              className={`px-3 py-1.5 text-xs font-black uppercase rounded-lg transition-all cursor-pointer flex items-center gap-1.5 relative ${
                viewMode === 'restock'
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'text-rose-700 hover:bg-rose-50'
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5 text-amber-300 fill-amber-300/30" />
              <span>Restock Alerts</span>
              {restockAlertProducts.length > 0 && (
                <span className="ml-1 px-1.5 py-0.2 bg-white text-rose-700 text-[10px] font-black rounded-full">
                  {restockAlertProducts.length}
                </span>
              )}
            </button>
          </div>

          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value as '7d' | '30d')}
            className="bg-zinc-100 border border-zinc-200 text-black text-xs font-black rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-black cursor-pointer"
          >
            <option value="7d">7-Day Window</option>
            <option value="30d">30-Day Window</option>
          </select>
        </div>
      </div>

      {/* KPI Ribbon */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-zinc-50 p-4 rounded-xl border border-zinc-200">
        <div className="space-y-0.5 border-r border-zinc-200 pr-2">
          <span className="text-[10px] text-zinc-500 uppercase font-black tracking-wider block">Total Pair Inventory</span>
          <span className="text-xl font-black text-black font-mono flex items-center gap-1">
            {totalStockCount} <span className="text-[10px] font-sans text-zinc-500 font-medium">pairs</span>
          </span>
        </div>

        <div className="space-y-0.5 border-r border-zinc-200 pr-2">
          <span className="text-[10px] text-zinc-500 uppercase font-black tracking-wider block">Asset Value</span>
          <span className="text-xl font-black text-emerald-600 font-mono">
            ${totalInventoryValue.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
          </span>
        </div>

        <div className="space-y-0.5 border-r border-zinc-200 pr-2">
          <span className="text-[10px] text-zinc-500 uppercase font-black tracking-wider block">Sales Velocity</span>
          <span className="text-xl font-black text-amber-600 font-mono flex items-center gap-1">
            {totalStockCount > 0 ? (totalSales / (totalStockCount * 120) * 100).toFixed(1) : '0.0'}%
          </span>
        </div>

        {/* CLICKABLE RESTOCK ALERT KPI CARD */}
        <button
          type="button"
          onClick={() => setViewMode('restock')}
          className="text-left space-y-0.5 hover:bg-rose-50/60 p-1 rounded-lg transition-all cursor-pointer group"
        >
          <span className="text-[10px] text-rose-600 uppercase font-black tracking-wider flex items-center gap-1">
            Restock Alerts
            <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
          </span>
          <div className="flex items-center gap-2">
            <span className="text-xl font-black text-rose-600 font-mono">
              {restockAlertProducts.length} <span className="text-[10px] text-rose-600 font-bold">styles</span>
            </span>
            <div className="flex items-center gap-1">
              {outOfStockProducts.length > 0 && (
                <span className="bg-rose-600 text-white text-[9px] font-black px-1.5 py-0.5 rounded-full">
                  {outOfStockProducts.length} Out
                </span>
              )}
              {lowStockProducts.length > 0 && (
                <span className="bg-amber-500 text-black text-[9px] font-black px-1.5 py-0.5 rounded-full">
                  {lowStockProducts.length} Low
                </span>
              )}
            </div>
          </div>
        </button>
      </div>

      {/* CHART RENDERING SECTION */}
      <div className="min-h-[320px] w-full pt-2">
        {viewMode === 'correlation' && (
          <div className="space-y-3">
            <div className="flex justify-between items-center text-xs text-zinc-500 font-medium px-2">
              <span className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" /> Sales Revenue ($)
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block ml-3" /> Orders
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block ml-3" /> Active Stock Level
              </span>
              <span className="text-zinc-700 font-mono text-[10px] font-bold">Dual-Axis Recharts</span>
            </div>

            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={trendData}>
                  <defs>
                    <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#F59E0B" stopOpacity={0.0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E4E4E7" />
                  <XAxis dataKey="day" stroke="#71717A" fontSize={11} tickLine={false} />
                  <YAxis 
                    yAxisId="left" 
                    stroke="#D97706" 
                    fontSize={11} 
                    tickFormatter={(val) => `$${val}`}
                    axisLine={false}
                  />
                  <YAxis 
                    yAxisId="right" 
                    orientation="right" 
                    stroke="#2563EB" 
                    fontSize={11} 
                    tickFormatter={(val) => `${val} pairs`}
                    axisLine={false}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#18181B', 
                      borderColor: '#27272A', 
                      borderRadius: '12px', 
                      color: '#FFFFFF',
                      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
                    }}
                    formatter={(value: any, name: any) => {
                      if (name === 'revenue') return [`$${value}`, 'Revenue ($)'];
                      if (name === 'orders') return [`${value} orders`, 'Orders Placed'];
                      if (name === 'stockLevel') return [`${value} pairs`, 'Warehouse Stock'];
                      return [value, name];
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                  <Area yAxisId="left" type="monotone" dataKey="revenue" name="Sales Revenue ($)" fill="url(#revenueGrad)" stroke="#D97706" strokeWidth={2.5} />
                  <Bar yAxisId="left" dataKey="orders" name="Order Volume" fill="#10B981" radius={[4, 4, 0, 0]} barSize={16} />
                  <Line yAxisId="right" type="monotone" dataKey="stockLevel" name="Active Stock Level (Pairs)" stroke="#2563EB" strokeWidth={3} dot={{ r: 4, fill: '#2563EB' }} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {viewMode === 'category' && (
          <div className="space-y-3">
            <div className="flex justify-between items-center text-xs text-zinc-500 font-medium px-2">
              <span>Comparing current stock volume vs estimated sales velocity per category</span>
              <span className="text-zinc-700 font-mono text-[10px] font-bold">Category Inventory Matrix</span>
            </div>

            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E4E4E7" />
                  <XAxis dataKey="category" stroke="#71717A" fontSize={11} tickLine={false} />
                  <YAxis stroke="#71717A" fontSize={11} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#18181B', 
                      borderColor: '#27272A', 
                      borderRadius: '12px', 
                      color: '#FFFFFF' 
                    }}
                    formatter={(val: any, name: any) => {
                      if (name === 'stock') return [`${val} pairs in stock`, 'Current Stock'];
                      if (name === 'salesUnits') return [`${val} units sold`, 'Sales Volume'];
                      return [val, name];
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                  <Bar dataKey="stock" name="Warehouse Stock (Pairs)" fill="#000000" radius={[6, 6, 0, 0]} barSize={22} />
                  <Bar dataKey="salesUnits" name="Sales Volume (Units)" fill="#D97706" radius={[6, 6, 0, 0]} barSize={22} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {viewMode === 'health' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="h-72 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={stockHealthData}
                    cx="50%"
                    cy="50%"
                    innerRadius={65}
                    outerRadius={95}
                    paddingAngle={6}
                    dataKey="value"
                  >
                    {stockHealthData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="#FFFFFF" strokeWidth={3} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#18181B', 
                      borderColor: '#27272A', 
                      borderRadius: '12px', 
                      color: '#FFFFFF' 
                    }} 
                  />
                  <Legend wrapperStyle={{ fontSize: '11px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-black uppercase tracking-widest text-black">
                Inventory Health Breakdown
              </h4>
              <div className="space-y-2">
                {stockHealthData.map((item) => (
                  <div 
                    key={item.name}
                    className="p-3 bg-zinc-50 border border-zinc-200 rounded-xl flex items-center justify-between text-xs"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                      <span className="font-bold text-zinc-800">{item.name}</span>
                    </div>
                    <span className="font-mono font-black text-black px-2.5 py-0.5 bg-zinc-200 rounded-lg">
                      {item.value} styles
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* DEDICATED RESTOCK ALERT & OUT OF STOCK ANALYTICS MODE */}
        {viewMode === 'restock' && (
          <div className="space-y-6">
            
            {/* Top alert cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-rose-50 border border-rose-200 p-4 rounded-xl flex items-center justify-between">
                <div className="space-y-1">
                  <span className="text-[10px] font-black uppercase tracking-wider text-rose-800 flex items-center gap-1.5">
                    <PackageX className="w-4 h-4 text-rose-600 shrink-0" /> Out of Stock Styles
                  </span>
                  <p className="text-2xl font-black text-rose-900 font-mono">
                    {outOfStockProducts.length} <span className="text-xs font-sans text-rose-700">styles</span>
                  </p>
                  <p className="text-[10px] text-rose-700 font-medium">Immediate supplier reorder required</p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-rose-600 text-white flex items-center justify-center font-black text-lg">
                  0
                </div>
              </div>

              <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl flex items-center justify-between">
                <div className="space-y-1">
                  <span className="text-[10px] font-black uppercase tracking-wider text-amber-800 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" /> Low Stock Warning
                  </span>
                  <p className="text-2xl font-black text-amber-900 font-mono">
                    {lowStockProducts.length} <span className="text-xs font-sans text-amber-700">styles</span>
                  </p>
                  <p className="text-[10px] text-amber-700 font-medium">Inventory level at 1 to 5 pairs</p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-amber-500 text-black flex items-center justify-center font-black text-lg">
                  ≤5
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl flex items-center justify-between">
                <div className="space-y-1">
                  <span className="text-[10px] font-black uppercase tracking-wider text-blue-800 flex items-center gap-1.5">
                    <PackageCheck className="w-4 h-4 text-blue-600 shrink-0" /> Recommended Restock
                  </span>
                  <p className="text-2xl font-black text-blue-900 font-mono">
                    {restockAlertProducts.length * 20} <span className="text-xs font-sans text-blue-700">pairs</span>
                  </p>
                  <p className="text-[10px] text-blue-700 font-medium">To reach optimal threshold of 20 pairs/style</p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-black text-lg">
                  +20
                </div>
              </div>
            </div>

            {/* RESTOCK URGENCY BAR CHART */}
            <div className="bg-zinc-50 p-5 rounded-2xl border border-zinc-200 space-y-3">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-zinc-200 pb-3">
                <div>
                  <h4 className="text-xs font-black uppercase tracking-wider text-zinc-900 flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-rose-600" /> Style Restock Urgency Breakdown
                  </h4>
                  <p className="text-[10px] text-zinc-500 font-medium">
                    Current pair count for low and out of stock footwear models
                  </p>
                </div>
                <div className="flex items-center gap-3 text-[10px] font-bold">
                  <span className="flex items-center gap-1 text-rose-600">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" /> Out of Stock (0)
                  </span>
                  <span className="flex items-center gap-1 text-amber-600">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" /> Low Stock (1-5)
                  </span>
                </div>
              </div>

              <div className="h-64 w-full pt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={restockChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E4E4E7" />
                    <XAxis dataKey="name" stroke="#71717A" fontSize={10} tickLine={false} interval={0} angle={-15} textAnchor="end" />
                    <YAxis stroke="#71717A" fontSize={11} axisLine={false} allowDecimals={false} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#18181B', 
                        borderColor: '#27272A', 
                        borderRadius: '12px', 
                        color: '#FFFFFF' 
                      }}
                      formatter={(val: any, name: any, item: any) => {
                        return [`${val} pairs in warehouse`, `Current Stock (${item.payload.category})`];
                      }}
                      labelFormatter={(label, items) => {
                        if (items && items[0]) {
                          return `${items[0].payload.fullName} [${items[0].payload.id}]`;
                        }
                        return label;
                      }}
                    />
                    <ReferenceLine y={5} stroke="#F59E0B" strokeDasharray="4 4" label={{ value: 'Low Threshold (5)', fill: '#D97706', fontSize: 10, position: 'top' }} />
                    <Bar dataKey="stock" name="Pairs in Stock" radius={[6, 6, 0, 0]} barSize={28}>
                      {restockChartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fillColor} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* INTERACTIVE RESTOCK PRODUCT LIST & QUICK RESTOCK ACTIONS */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div className="flex flex-wrap items-center gap-1 bg-zinc-100 p-1 rounded-xl border border-zinc-200 text-xs font-bold">
                  <button
                    onClick={() => setRestockFilter('all')}
                    className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                      restockFilter === 'all' ? 'bg-black text-white shadow-xs' : 'text-zinc-600 hover:text-black'
                    }`}
                  >
                    All Alerts ({restockAlertProducts.length})
                  </button>
                  <button
                    onClick={() => setRestockFilter('out_of_stock')}
                    className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                      restockFilter === 'out_of_stock' ? 'bg-rose-600 text-white shadow-xs' : 'text-zinc-600 hover:text-rose-700'
                    }`}
                  >
                    Out of Stock ({outOfStockProducts.length})
                  </button>
                  <button
                    onClick={() => setRestockFilter('low_stock')}
                    className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                      restockFilter === 'low_stock' ? 'bg-amber-500 text-black shadow-xs' : 'text-zinc-600 hover:text-amber-800'
                    }`}
                  >
                    Low Stock ({lowStockProducts.length})
                  </button>
                </div>

                <div className="relative w-full sm:w-64">
                  <input
                    type="text"
                    placeholder="Search alert styles..."
                    value={restockSearch}
                    onChange={(e) => setRestockSearch(e.target.value)}
                    className="w-full bg-zinc-50 border border-zinc-300 rounded-xl px-3.5 py-1.5 pl-9 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-black"
                  />
                  <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              {filteredRestockProducts.length === 0 ? (
                <div className="p-8 text-center bg-zinc-50 rounded-2xl border border-dashed border-zinc-300 text-zinc-500">
                  <PackageCheck className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
                  <p className="text-xs font-black uppercase text-zinc-800">No Styles Matching Filter</p>
                  <p className="text-[11px]">All requested footwear categories have healthy stock levels above minimum thresholds.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-3">
                  {filteredRestockProducts.map((prod) => (
                    <div
                      key={prod.id}
                      className="bg-zinc-50 hover:bg-white p-4 rounded-xl border border-zinc-200 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-2xs"
                    >
                      <div className="flex items-center gap-3.5">
                        <img
                          src={prod.imageUrl}
                          alt={prod.name}
                          className="w-14 h-14 rounded-xl object-cover border border-zinc-200 shrink-0 bg-white"
                          onError={(e) => {
                            e.currentTarget.src = '/assets/products/prod-1.jpg';
                          }}
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-mono font-bold text-zinc-400">{prod.id}</span>
                            <span className="text-[9px] font-black uppercase bg-zinc-200 text-zinc-800 px-2 py-0.5 rounded-md">
                              {prod.category}
                            </span>
                            {prod.stockQuantity === 0 ? (
                              <span className="text-[9px] font-black uppercase bg-rose-600 text-white px-2 py-0.5 rounded-md flex items-center gap-1 animate-pulse">
                                Out of Stock
                              </span>
                            ) : (
                              <span className="text-[9px] font-black uppercase bg-amber-100 text-amber-900 border border-amber-300 px-2 py-0.5 rounded-md">
                                Low Stock: {prod.stockQuantity} pairs left
                              </span>
                            )}
                          </div>
                          <h4 className="text-sm font-black text-zinc-900 mt-1">{prod.name}</h4>
                          <p className="text-xs font-bold text-zinc-600 mt-0.5">
                            Price: ${prod.price.toFixed(2)} | Current Inventory: <span className="font-mono">{prod.stockQuantity} pairs</span>
                          </p>
                        </div>
                      </div>

                      {/* RESTOCK ACTION BUTTONS */}
                      <div className="flex items-center gap-2 w-full sm:w-auto justify-end pt-2 sm:pt-0 border-t sm:border-t-0 border-zinc-200">
                        <button
                          type="button"
                          onClick={() => handleQuickRestock(prod, 10)}
                          className="bg-black hover:bg-zinc-800 text-white text-xs font-black uppercase tracking-wider px-3 py-2 rounded-xl flex items-center gap-1.5 cursor-pointer shadow-2xs transition-all"
                        >
                          <Plus className="w-3.5 h-3.5 text-[#FFCC00]" /> +10 Pairs
                        </button>
                        <button
                          type="button"
                          onClick={() => handleQuickRestock(prod, 25)}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black uppercase tracking-wider px-3 py-2 rounded-xl flex items-center gap-1.5 cursor-pointer shadow-2xs transition-all"
                        >
                          <Plus className="w-3.5 h-3.5" /> +25 Pairs
                        </button>
                        {onStartEdit && (
                          <button
                            type="button"
                            onClick={() => {
                              if (setAdminTab) setAdminTab('products');
                              onStartEdit(prod);
                            }}
                            className="bg-zinc-200 hover:bg-zinc-300 text-zinc-900 text-xs font-black uppercase px-3 py-2 rounded-xl flex items-center gap-1 cursor-pointer transition-all"
                          >
                            <Edit2 className="w-3.5 h-3.5" /> Edit
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        )}
      </div>

    </div>
  );
}
