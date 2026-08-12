import React, { useState } from 'react';
import { Product, Order, User, Review } from '../../types';
import SalesStockAnalytics from '../SalesStockAnalytics';
import {
  TrendingUp,
  Package,
  ShoppingBag,
  Users,
  Plus,
  Edit2,
  Trash2,
  Check,
  X,
  Eye,
  Search,
  Filter,
  DollarSign,
  Image as ImageIcon,
  BarChart3,
  PieChart as PieIcon,
  Sparkles,
  Layers,
  Upload,
  Settings as SettingsIcon,
  FileText,
  Download,
  ShieldCheck,
  Mail,
  RefreshCw,
  Save,
  Bell,
  AlertTriangle,
  PackageX,
  PackageCheck,
  Ticket,
  Tag,
  Copy,
  Gift
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  ReferenceLine
} from 'recharts';

interface AdminViewProps {
  adminTab: string;
  setAdminTab?: (tab: string) => void;
  products: Product[];
  orders: Order[];
  users: User[];
  onAddProduct: (product: Product) => void;
  onUpdateProduct: (product: Product) => void;
  onDeleteProduct: (productId: string) => void;
  onUpdateOrderStatus: (orderId: string, status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled') => void;
  onShowNotification: (message: string, type: 'success' | 'error' | 'info') => void;
  coupons?: { code: string; discount: number }[];
  onAddCoupon?: (coupon: { code: string; discount: number }) => void;
  onDeleteCoupon?: (code: string) => void;
  onResetSandbox?: () => void;
}

const PRESET_FOOTWEAR_IMAGES = [
  { name: 'Casual Leather Loafer', url: '/assets/products/prod-7.jpg' },
  { name: 'Urban Trail Runner', url: '/assets/products/prod-1.jpg' },
  { name: 'Heritage Leather Boot', url: '/assets/products/prod-12.jpg' },
  { name: 'Monk Strap Oxford', url: '/assets/products/prod-10.jpg' },
  { name: 'Minimalist Court Sneaker', url: '/assets/products/prod-6.jpg' },
  { name: 'Anatomical Comfort Sandal', url: '/assets/products/prod-16.jpg' }
];

const renderProductImage = (imageUrl: string, className = "w-12 h-12") => {
  const isUrl = imageUrl && (
    imageUrl.startsWith('http') || 
    imageUrl.startsWith('https') || 
    imageUrl.includes('/') || 
    imageUrl.includes('.')
  );
  
  if (isUrl) {
    return (
      <img
        src={imageUrl}
        alt="Product"
        className={`${className} rounded-xl object-cover border border-zinc-200 shrink-0 shadow-2xs`}
        referrerPolicy="no-referrer"
        onError={(e) => {
          e.currentTarget.style.display = 'none';
          const parent = e.currentTarget.parentElement;
          if (parent && !parent.querySelector('.img-fallback-emoji')) {
            const fallback = document.createElement('div');
            fallback.className = `${className} img-fallback-emoji bg-zinc-100 rounded-xl flex items-center justify-center text-xl font-bold shrink-0 border border-zinc-200`;
            fallback.innerHTML = '👟';
            parent.appendChild(fallback);
          }
        }}
      />
    );
  }
  return (
    <div className={`${className} bg-zinc-100 rounded-xl flex items-center justify-center text-xl font-bold shrink-0 border border-zinc-200`}>
      👟
    </div>
  );
};

export default function AdminView({
  adminTab,
  setAdminTab,
  products,
  orders,
  users,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  onUpdateOrderStatus,
  onShowNotification,
  coupons = [],
  onAddCoupon,
  onDeleteCoupon,
  onResetSandbox
}: AdminViewProps) {
  const [isEditingProduct, setIsEditingProduct] = useState<Product | null>(null);
  const [isAddingProduct, setIsAddingProduct] = useState(false);

  const [banners, setBanners] = useState([
    { id: 'b1', title: 'Summer Comfort Footwear Line', sub: 'Up to 30% Off Selected Styles', img: '/assets/products/prod-1.jpg', active: true },
    { id: 'b2', title: 'Anatomical Orthotic Loafers', sub: 'Handcrafted Genuine Italian Calfskin', img: '/assets/products/prod-7.jpg', active: true }
  ]);
  const [isAddingBanner, setIsAddingBanner] = useState(false);
  const [bannerTitle, setBannerTitle] = useState('');
  const [bannerSub, setBannerSub] = useState('');
  const [bannerImg, setBannerImg] = useState('/assets/products/prod-6.jpg');

  const [showCouponModal, setShowCouponModal] = useState(false);
  const [newCode, setNewCode] = useState('');
  const [newDisc, setNewDisc] = useState(15);

  const [prodName, setProdName] = useState('');
  const [prodDesc, setProdDesc] = useState('');
  const [prodPrice, setProdPrice] = useState(99.99);
  const [prodCategory, setProdCategory] = useState('Casual');
  const [prodStock, setProdStock] = useState(15);
  const [prodImgUrl, setProdImgUrl] = useState('/assets/products/prod-1.jpg');
  const [prodStatus, setProdStatus] = useState<'Active' | 'Draft'>('Active');

  const [orderFilter, setOrderFilter] = useState('All');
  const [productSearch, setProductSearch] = useState('');

  const totalSales = orders
    .filter((o) => o.status !== 'Cancelled')
    .reduce((acc, o) => acc + o.totalAmount, 0);

  const activeProductsCount = products.filter((p) => p.status === 'Active').length;
  const pendingOrdersCount = orders.filter((o) => o.status === 'Pending').length;

  const salesTrendData = [
    { name: 'Mon', revenue: 1240, orders: 8 },
    { name: 'Tue', revenue: 1890, orders: 12 },
    { name: 'Wed', revenue: 2300, orders: 15 },
    { name: 'Thu', revenue: 1780, orders: 11 },
    { name: 'Fri', revenue: 2890, orders: 19 },
    { name: 'Sat', revenue: 3450, orders: 24 },
    { name: 'Sun', revenue: totalSales > 0 ? totalSales : 2100, orders: orders.length || 14 }
  ];

  const categoryStockData = ['Running', 'Formal', 'Casual', 'Sports', 'Walking', 'Boots', 'Loafers', 'Sandals'].map(cat => {
    const prodsInCat = products.filter(p => p.category === cat);
    const stockSum = prodsInCat.reduce((sum, p) => sum + p.stockQuantity, 0);
    return { name: cat, stock: stockSum, styles: prodsInCat.length };
  });

  const orderStatusPieData = [
    { name: 'Delivered', value: orders.filter(o => o.status === 'Delivered').length || 4, color: '#10B981' },
    { name: 'Shipped', value: orders.filter(o => o.status === 'Shipped').length || 3, color: '#3B82F6' },
    { name: 'Processing', value: orders.filter(o => o.status === 'Processing').length || 2, color: '#F59E0B' },
    { name: 'Pending', value: pendingOrdersCount || 1, color: '#EF4444' }
  ];

  const lowStockItemsList = products.filter((p) => p.stockQuantity <= 5);

  const restockAlertChartData = lowStockItemsList.map((p) => ({
    id: p.id,
    name: p.name.length > 18 ? `${p.name.slice(0, 16)}...` : p.name,
    fullName: p.name,
    stock: p.stockQuantity,
    category: p.category,
    price: p.price,
    fillColor: p.stockQuantity === 0 ? '#EF4444' : '#F59E0B'
  }));

  const handleImageFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        onShowNotification('File size exceeds 5MB limit. Please choose a smaller image.', 'error');
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setProdImgUrl(event.target.result as string);
          onShowNotification('Product image uploaded successfully!', 'success');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCreateOrUpdateProduct = (e: React.FormEvent) => {
    e.preventDefault();

    if (!prodName || prodPrice <= 0 || prodStock < 0) {
      onShowNotification('Please input valid product details.', 'error');
      return;
    }

    if (isEditingProduct) {
      const updated: Product = {
        ...isEditingProduct,
        name: prodName,
        description: prodDesc,
        price: prodPrice,
        category: prodCategory,
        stockQuantity: prodStock,
        imageUrl: prodImgUrl || '👟',
        status: prodStatus
      };
      onUpdateProduct(updated);
      setIsEditingProduct(null);
      onShowNotification('Product updated successfully.', 'success');
    } else {
      const uniqueNum = Math.floor(1000 + Math.random() * 9000);
      const created: Product = {
        id: `PRD-${uniqueNum}`,
        name: prodName,
        description: prodDesc,
        price: prodPrice,
        sizes: [7, 8, 9, 10, 11],
        colors: ['Black', 'Brown', 'White'],
        category: prodCategory,
        stockQuantity: prodStock,
        imageUrl: prodImgUrl || '/assets/products/prod-1.jpg',
        rating: 5.0,
        reviews: [],
        status: prodStatus,
        createdAt: new Date().toISOString().split('T')[0]
      };
      onAddProduct(created);
      setIsAddingProduct(false);
      onShowNotification(`New style added with ID ${created.id}.`, 'success');
    }

    resetForm();
  };

  const handleStartEdit = (product: Product) => {
    setIsEditingProduct(product);
    setIsAddingProduct(false);
    setProdName(product.name);
    setProdDesc(product.description);
    setProdPrice(product.price);
    setProdCategory(product.category);
    setProdStock(product.stockQuantity);
    setProdImgUrl(product.imageUrl);
    setProdStatus(product.status);
  };

  const resetForm = () => {
    setProdName('');
    setProdDesc('');
    setProdPrice(99.99);
    setProdCategory('Casual');
    setProdStock(15);
    setProdImgUrl('/assets/products/prod-1.jpg');
    setProdStatus('Active');
  };

  const handleCreateCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCode.trim()) return;
    if (onAddCoupon) {
      const discFraction = newDisc > 1 ? newDisc / 100 : newDisc;
      onAddCoupon({ code: newCode.toUpperCase().trim(), discount: discFraction });
      setNewCode('');
      onShowNotification(`Sales Offer Coupon ${newCode.toUpperCase().trim()} activated (${Math.round(discFraction * 100)}% OFF).`, 'success');
    }
  };

  const handleCreateBannerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bannerTitle.trim()) return;
    const newB = {
      id: 'b-' + Date.now(),
      title: bannerTitle,
      sub: bannerSub,
      img: bannerImg || '/assets/products/prod-1.jpg',
      active: true
    };
    setBanners([newB, ...banners]);
    setBannerTitle('');
    setBannerSub('');
    setIsAddingBanner(false);
    onShowNotification('New promotional hero banner published!', 'success');
  };

  return (
    <div className="bg-white text-zinc-900 font-sans min-h-screen py-8 px-4 sm:px-8 max-w-7xl mx-auto space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-zinc-200 pb-6 gap-4">
        <div>
          <span className="text-amber-600 font-black text-xs uppercase tracking-widest block flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Executive Command Dashboard
          </span>
          <h2 className="text-3xl font-black text-zinc-900 uppercase tracking-tight mt-1">Administrative Hub</h2>
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setShowCouponModal(true)}
            className="bg-amber-500 hover:bg-amber-600 text-black px-4 py-2.5 font-black uppercase tracking-wider text-xs rounded-xl flex items-center gap-2 cursor-pointer shadow-md transition-all shrink-0"
          >
            <Ticket className="w-4 h-4 stroke-[2.5]" /> Create Sales Coupon
          </button>

          <button
            onClick={() => {
              resetForm();
              setIsAddingProduct(true);
              if (setAdminTab) setAdminTab('products');
            }}
            className="bg-black hover:bg-zinc-800 text-white px-5 py-2.5 font-black uppercase tracking-wider text-xs rounded-xl flex items-center gap-2 cursor-pointer shadow-md transition-all shrink-0"
          >
            <Plus className="w-4 h-4 stroke-[3]" /> Add Stock Product
          </button>
          
          <div className="text-xs bg-zinc-100 text-zinc-900 px-4 py-2 rounded-xl font-bold border border-zinc-200 flex items-center gap-2">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            Admin Verified
          </div>
        </div>
      </div>

      {/* OVERVIEW PANEL */}
      {adminTab === 'overview' && (
        <div className="space-y-8">
          
          {/* Bento Stats row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-2xs flex items-center justify-between">
              <div>
                <span className="block text-[10px] font-black uppercase tracking-widest text-zinc-500">Total Sales</span>
                <span className="text-2xl font-black text-zinc-900 block mt-1">${totalSales.toFixed(2)}</span>
                <span className="text-[10px] text-emerald-600 font-bold block mt-1">↑ 18.2% vs Last Month</span>
              </div>
              <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl border border-emerald-200">
                <DollarSign className="w-6 h-6" />
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-2xs flex items-center justify-between">
              <div>
                <span className="block text-[10px] font-black uppercase tracking-widest text-zinc-500">Orders Placed</span>
                <span className="text-2xl font-black text-zinc-900 block mt-1">{orders.length}</span>
                <span className="text-[10px] text-amber-600 font-bold block mt-1">{pendingOrdersCount} pending approvals</span>
              </div>
              <div className="p-3 bg-amber-50 text-amber-600 rounded-xl border border-amber-200">
                <ShoppingBag className="w-6 h-6" />
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-2xs flex items-center justify-between">
              <div>
                <span className="block text-[10px] font-black uppercase tracking-widest text-zinc-500">Active Styles</span>
                <span className="text-2xl font-black text-zinc-900 block mt-1">{activeProductsCount}</span>
                <span className="text-[10px] text-blue-600 font-bold block mt-1">{products.length - activeProductsCount} in Draft</span>
              </div>
              <div className="p-3 bg-blue-50 text-blue-600 rounded-xl border border-blue-200">
                <Package className="w-6 h-6" />
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-2xs flex items-center justify-between">
              <div>
                <span className="block text-[10px] font-black uppercase tracking-widest text-zinc-500">Registered Buyers</span>
                <span className="text-2xl font-black text-zinc-900 block mt-1">{users.length}</span>
                <span className="text-[10px] text-zinc-500 font-semibold block mt-1">2 Administrators</span>
              </div>
              <div className="p-3 bg-purple-50 text-purple-600 rounded-xl border border-purple-200">
                <Users className="w-6 h-6" />
              </div>
            </div>
          </div>

          {/* HIGH IMPACT RESTOCK INVENTORY ALERT BANNER */}
          {(() => {
            const outOfStockItems = products.filter((p) => p.stockQuantity === 0);
            const lowStockItems = products.filter((p) => p.stockQuantity > 0 && p.stockQuantity <= 5);
            if (outOfStockItems.length === 0 && lowStockItems.length === 0) return null;

            return (
              <div className="bg-gradient-to-r from-rose-950 via-zinc-900 to-black text-white p-5 rounded-2xl border border-rose-500/30 shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 bg-rose-600 text-white rounded-xl shrink-0 mt-0.5 shadow-sm">
                    <AlertTriangle className="w-6 h-6 stroke-[2.5]" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] font-black uppercase tracking-widest bg-rose-600 text-white px-2 py-0.5 rounded-full">
                        Restock Alert
                      </span>
                      <span className="text-xs text-rose-300 font-mono font-bold">
                        {outOfStockItems.length} Out of Stock | {lowStockItems.length} Low Stock
                      </span>
                    </div>
                    <h4 className="text-sm font-black uppercase tracking-tight text-white mt-1">
                      {outOfStockItems.length > 0 
                        ? `Out of Stock: ${outOfStockItems.map(p => p.name).join(', ')}`
                        : `${lowStockItems.length} footwear styles critically low on stock`}
                    </h4>
                    <p className="text-xs text-zinc-300 font-medium mt-0.5">
                      Explore style breakdown, restock urgency Recharts visualization, and perform quick +10 / +25 pair replenishments below.
                    </p>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* DEDICATED SALES TRENDS & STOCK LEVEL ANALYTICS COMPONENT (RECHARTS) */}
          <SalesStockAnalytics 
            products={products} 
            orders={orders} 
            totalSales={totalSales} 
            onUpdateProduct={onUpdateProduct}
            onStartEdit={(prod) => handleStartEdit(prod)}
            onShowNotification={onShowNotification}
            setAdminTab={setAdminTab}
          />

          {/* VISUAL ANALYTICS & CHARTS SECTION */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-zinc-200 shadow-2xs space-y-4">
              <div className="flex justify-between items-center border-b border-zinc-200 pb-3">
                <div>
                  <h3 className="text-base font-black text-zinc-900 flex items-center gap-2 uppercase tracking-tight">
                    <BarChart3 className="w-5 h-5 text-black" /> Sales & Revenue Weekly Trend
                  </h3>
                  <p className="text-[10px] text-zinc-500 font-medium">Real-time revenue metrics from completed orders</p>
                </div>
                <span className="text-[10px] font-mono bg-zinc-100 text-black px-3 py-1 rounded-full border border-zinc-200 font-bold">
                  7-Day Feed
                </span>
              </div>

              <div className="h-64 w-full pt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={salesTrendData}>
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#000000" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#000000" stopOpacity={0.0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E4E4E7" />
                    <XAxis dataKey="name" stroke="#71717A" fontSize={11} />
                    <YAxis stroke="#71717A" fontSize={11} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#18181B', borderColor: '#27272A', borderRadius: '12px', color: '#FFFFFF' }}
                      formatter={(val: any) => [`$${val}`, 'Revenue']}
                    />
                    <Area type="monotone" dataKey="revenue" stroke="#000000" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-2xs space-y-4">
              <div className="border-b border-zinc-200 pb-3">
                <h3 className="text-base font-black text-zinc-900 flex items-center gap-2 uppercase tracking-tight">
                  <PieIcon className="w-5 h-5 text-black" /> Dispatch Status Split
                </h3>
                <p className="text-[10px] text-zinc-500 font-medium">Distribution of current buyer orders</p>
              </div>

              <div className="h-56 w-full flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={orderStatusPieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {orderStatusPieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ backgroundColor: '#18181B', borderColor: '#27272A', borderRadius: '12px', color: '#FFFFFF' }} />
                    <Legend wrapperStyle={{ fontSize: '11px', color: '#71717A' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Category Stock Inventory BarChart */}
          <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-2xs space-y-4">
            <div className="border-b border-zinc-200 pb-3">
              <h3 className="text-base font-black text-zinc-900 flex items-center gap-2 uppercase tracking-tight">
                <Layers className="w-5 h-5 text-black" /> Category Stock Distribution
              </h3>
              <p className="text-[10px] text-zinc-500 font-medium">Footwear pair counts currently stored in warehouse by category</p>
            </div>

            <div className="h-64 w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryStockData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E4E4E7" />
                  <XAxis dataKey="name" stroke="#71717A" fontSize={11} />
                  <YAxis stroke="#71717A" fontSize={11} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#18181B', borderColor: '#27272A', borderRadius: '12px', color: '#FFFFFF' }}
                    formatter={(val: any) => [`${val} pairs`, 'In Warehouse']}
                  />
                  <Bar dataKey="stock" fill="#000000" radius={[6, 6, 0, 0]} barSize={28} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* DEDICATED RESTOCK ALERTS SECTION (CRITICAL LOW STOCK <= 5 PAIRS) */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-rose-200 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-zinc-200 pb-4 gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="p-1.5 bg-rose-600 text-white rounded-lg shadow-2xs">
                    <AlertTriangle className="w-5 h-5 stroke-[2.5]" />
                  </span>
                  <h3 className="text-base font-black text-zinc-900 uppercase tracking-tight flex items-center gap-2">
                    Restock Alerts (Critical Stock ≤ 5 Pairs)
                  </h3>
                </div>
                <p className="text-xs text-zinc-500 font-medium mt-1">
                  Recharts visualization identifying low inventory footwear requiring quick replenishment
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="bg-rose-100 text-rose-900 text-xs font-black px-3 py-1 rounded-full border border-rose-200">
                  {lowStockItemsList.length} Styles Alert
                </span>
              </div>
            </div>

            {lowStockItemsList.length === 0 ? (
              <div className="p-8 text-center bg-zinc-50 rounded-xl border border-dashed border-zinc-300">
                <PackageCheck className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
                <h4 className="text-xs font-black uppercase text-zinc-800">Inventory Status Healthy</h4>
                <p className="text-[11px] text-zinc-500 font-medium">All footwear styles currently have more than 5 pairs in warehouse stock.</p>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Recharts BarChart visualizing low stock products */}
                <div className="bg-zinc-50 p-5 rounded-xl border border-zinc-200 space-y-2">
                  <div className="flex justify-between items-center text-xs font-bold text-zinc-600 mb-1">
                    <span>Low Stock Quantity Chart (Pairs in Stock)</span>
                    <span className="text-[10px] text-amber-700 uppercase font-extrabold">Threshold ≤ 5 Pairs</span>
                  </div>
                  <div className="h-60 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={restockAlertChartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E4E4E7" />
                        <XAxis dataKey="name" stroke="#71717A" fontSize={10} interval={0} angle={-10} textAnchor="end" />
                        <YAxis stroke="#71717A" fontSize={11} allowDecimals={false} />
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#18181B', borderColor: '#27272A', borderRadius: '12px', color: '#FFFFFF' }}
                          formatter={(val: any) => [`${val} pairs`, 'Current Stock']}
                          labelFormatter={(label, items) => items && items[0] ? `${items[0].payload.fullName} [${items[0].payload.id}]` : label}
                        />
                        <ReferenceLine y={5} stroke="#F59E0B" strokeDasharray="4 4" label={{ value: 'Low Stock Limit (5)', fill: '#D97706', fontSize: 10, position: 'top' }} />
                        <Bar dataKey="stock" name="Pairs in Stock" radius={[6, 6, 0, 0]} barSize={32}>
                          {restockAlertChartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fillColor} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Quick-action Restock Table */}
                <div className="space-y-3">
                  <h4 className="text-xs font-black uppercase tracking-wider text-zinc-900">
                    Quick Restock Action Panel
                  </h4>
                  <div className="grid grid-cols-1 gap-2.5">
                    {lowStockItemsList.map((prod) => (
                      <div
                        key={prod.id}
                        className="bg-zinc-50 hover:bg-zinc-100/80 p-3.5 rounded-xl border border-zinc-200 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3">
                          {renderProductImage(prod.imageUrl, "w-12 h-12")}
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] font-mono text-zinc-400 font-bold">{prod.id}</span>
                              {prod.stockQuantity === 0 ? (
                                <span className="bg-rose-600 text-white text-[9px] font-black uppercase px-2 py-0.5 rounded-md">
                                  Out of Stock (0)
                                </span>
                              ) : (
                                <span className="bg-amber-100 text-amber-900 border border-amber-300 text-[9px] font-black uppercase px-2 py-0.5 rounded-md">
                                  Low Stock ({prod.stockQuantity} pairs)
                                </span>
                              )}
                              <span className="text-[9px] font-bold text-zinc-500 uppercase">{prod.category}</span>
                            </div>
                            <h5 className="text-xs font-black text-zinc-900 mt-0.5">{prod.name}</h5>
                            <p className="text-[11px] font-medium text-zinc-600">
                              Price: ${prod.price.toFixed(2)}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 w-full sm:w-auto justify-end pt-2 sm:pt-0 border-t sm:border-t-0 border-zinc-200">
                          <button
                            type="button"
                            onClick={() => {
                              const updated: Product = { ...prod, stockQuantity: prod.stockQuantity + 10 };
                              onUpdateProduct(updated);
                              onShowNotification(`Restocked +10 pairs for ${prod.name}. New total: ${updated.stockQuantity} pairs.`, 'success');
                            }}
                            className="bg-black hover:bg-zinc-800 text-white text-[11px] font-black uppercase tracking-wider px-3 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer transition-all shadow-xs"
                          >
                            <Plus className="w-3.5 h-3.5 text-[#FFCC00]" /> +10 Restock
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              const updated: Product = { ...prod, stockQuantity: prod.stockQuantity + 25 };
                              onUpdateProduct(updated);
                              onShowNotification(`Restocked +25 pairs for ${prod.name}. New total: ${updated.stockQuantity} pairs.`, 'success');
                            }}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-black uppercase tracking-wider px-3 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer transition-all shadow-xs"
                          >
                            <Plus className="w-3.5 h-3.5" /> +25 Restock
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>
      )}

      {/* PRODUCTS MANAGEMENT TAB */}
      {adminTab === 'products' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-zinc-50 p-4 rounded-2xl border border-zinc-200">
            <div className="relative w-full sm:w-80">
              <input
                type="text"
                value={productSearch}
                onChange={(e) => setProductSearch(e.target.value)}
                className="w-full bg-white text-zinc-900 border border-zinc-300 rounded-xl px-4 py-2 pl-10 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-black"
              />
              <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>

            <button
              onClick={() => {
                resetForm();
                setIsAddingProduct(true);
              }}
              className="bg-black hover:bg-zinc-800 text-white px-5 py-2 text-xs font-black uppercase tracking-wider rounded-xl flex items-center gap-2 cursor-pointer shadow-sm transition-all"
            >
              <Plus className="w-4 h-4" /> Add Product
            </button>
          </div>

          {/* ADD / EDIT PRODUCT MODAL FORM OVERLAY */}
          {(isAddingProduct || isEditingProduct) && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 overflow-y-auto">
              <div className="bg-zinc-50 border border-zinc-300 rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto my-auto">
                <div className="flex justify-between items-center border-b border-zinc-200 pb-4">
                  <h3 className="text-lg font-black text-zinc-900 uppercase tracking-tight flex items-center gap-2">
                    <Package className="w-5 h-5 text-black" />
                    {isEditingProduct ? `Edit Style: ${isEditingProduct.name}` : 'Catalog New Product'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      setIsAddingProduct(false);
                      setIsEditingProduct(null);
                    }}
                    className="text-zinc-400 hover:text-zinc-900 cursor-pointer p-1.5 rounded-lg hover:bg-zinc-200"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

              <form onSubmit={handleCreateOrUpdateProduct} className="space-y-5 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-black uppercase text-zinc-500 mb-1">Product Name</label>
                    <input
                      type="text"
                      required
                      value={prodName}
                      onChange={(e) => setProdName(e.target.value)}
                      className="w-full bg-white border border-zinc-300 rounded-xl px-3.5 py-2.5 font-bold focus:ring-1 focus:ring-black focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-black uppercase text-zinc-500 mb-1">Retail Price ($)</label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      value={prodPrice}
                      onChange={(e) => setProdPrice(parseFloat(e.target.value) || 0)}
                      className="w-full bg-white border border-zinc-300 rounded-xl px-3.5 py-2.5 font-mono font-bold focus:ring-1 focus:ring-black focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[10px] font-black uppercase text-zinc-500 mb-1">Category</label>
                    <select
                      value={prodCategory}
                      onChange={(e) => setProdCategory(e.target.value)}
                      className="w-full bg-white border border-zinc-300 rounded-xl px-3.5 py-2.5 font-bold focus:ring-1 focus:ring-black focus:outline-none"
                    >
                      {['Casual', 'Formal', 'Running', 'Sports', 'Walking', 'Boots', 'Loafers', 'Sandals'].map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-black uppercase text-zinc-500 mb-1">Stock Quantity (Pairs)</label>
                    <input
                      type="number"
                      required
                      value={prodStock}
                      onChange={(e) => setProdStock(parseInt(e.target.value) || 0)}
                      className="w-full bg-white border border-zinc-300 rounded-xl px-3.5 py-2.5 font-mono font-bold focus:ring-1 focus:ring-black focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-black uppercase text-zinc-500 mb-1">Publish Status</label>
                    <select
                      value={prodStatus}
                      onChange={(e: any) => setProdStatus(e.target.value)}
                      className="w-full bg-white border border-zinc-300 rounded-xl px-3.5 py-2.5 font-bold focus:ring-1 focus:ring-black focus:outline-none"
                    >
                      <option value="Active">Active (Visible)</option>
                      <option value="Draft">Draft (Hidden)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-black uppercase text-zinc-500 mb-1">Description</label>
                  <textarea
                    rows={3}
                    value={prodDesc}
                    onChange={(e) => setProdDesc(e.target.value)}
                    className="w-full bg-white border border-zinc-300 rounded-xl px-3.5 py-2.5 font-medium focus:ring-1 focus:ring-black focus:outline-none"
                  />
                </div>

                {/* Image Upload or Preset Picker */}
                <div className="space-y-3">
                  <label className="block text-[10px] font-black uppercase text-zinc-500">Product Image URL or Direct File Upload</label>
                  
                  <div className="flex flex-col sm:flex-row gap-3 items-center">
                    <input
                      type="text"
                      value={prodImgUrl}
                      onChange={(e) => setProdImgUrl(e.target.value)}
                      className="w-full bg-white border border-zinc-300 rounded-xl px-3.5 py-2.5 font-mono text-xs focus:ring-1 focus:ring-black focus:outline-none"
                    />

                    <label className="bg-black hover:bg-zinc-800 text-white font-black text-xs uppercase tracking-wider px-4 py-2.5 rounded-xl cursor-pointer shrink-0 flex items-center gap-1.5 shadow-sm transition-colors">
                      <Upload className="w-4 h-4" /> Upload File
                      <input type="file" accept="image/*" onChange={handleImageFileUpload} className="hidden" />
                    </label>
                  </div>

                  {/* Preset quick selection */}
                  <div>
                    <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block mb-2">Or select from high-resolution studio presets:</span>
                    <div className="grid grid-cols-2 sm:grid-cols-6 gap-2">
                      {PRESET_FOOTWEAR_IMAGES.map((preset, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setProdImgUrl(preset.url)}
                          className={`border rounded-xl p-1.5 flex flex-col items-center gap-1 text-center cursor-pointer transition-all ${
                            prodImgUrl === preset.url ? 'border-black bg-zinc-200/80 ring-1 ring-black' : 'border-zinc-300 hover:border-zinc-400 bg-white'
                          }`}
                        >
                          <img src={preset.url} alt={preset.name} className="w-10 h-10 object-cover rounded-lg" referrerPolicy="no-referrer" />
                          <span className="text-[9px] font-bold text-zinc-700 line-clamp-1">{preset.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-zinc-200">
                  <button
                    type="button"
                    onClick={() => {
                      setIsAddingProduct(false);
                      setIsEditingProduct(null);
                    }}
                    className="px-5 py-2.5 text-xs font-black uppercase text-zinc-600 hover:text-black cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-black hover:bg-zinc-800 text-white px-6 py-2.5 text-xs font-black uppercase tracking-wider rounded-xl cursor-pointer shadow-md transition-colors"
                  >
                    {isEditingProduct ? 'Save Product Changes' : 'Publish Product to Store'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

          {/* PRODUCTS TABLE */}
          <div className="bg-white rounded-2xl border border-zinc-200 overflow-hidden shadow-2xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-zinc-50 text-zinc-500 font-black uppercase border-b border-zinc-200 text-[10px] tracking-wider">
                  <tr>
                    <th className="p-4">Footwear Item</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Price</th>
                    <th className="p-4">Warehouse Stock</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 font-medium">
                  {products
                    .filter(p => p.name.toLowerCase().includes(productSearch.toLowerCase()) || p.category.toLowerCase().includes(productSearch.toLowerCase()))
                    .map((product) => (
                      <tr key={product.id} className="hover:bg-zinc-50/60 transition-colors">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            {renderProductImage(product.imageUrl, "w-10 h-10")}
                            <div>
                              <p className="font-black text-zinc-900">{product.name}</p>
                              <p className="text-[10px] text-zinc-500 font-mono">ID: {product.id}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          <span className="bg-zinc-100 text-zinc-800 font-bold px-2.5 py-1 rounded-md text-[10px]">
                            {product.category}
                          </span>
                        </td>
                        <td className="p-4 font-mono font-bold text-zinc-900">${product.price.toFixed(2)}</td>
                        <td className="p-4">
                          <span className={`font-mono font-bold ${product.stockQuantity <= 5 ? 'text-rose-600' : 'text-zinc-900'}`}>
                            {product.stockQuantity} pairs
                          </span>
                        </td>
                        <td className="p-4">
                          <span className={`text-[9px] uppercase font-black px-2 py-0.5 rounded-full border ${
                            product.status === 'Active' ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : 'bg-zinc-100 text-zinc-600 border-zinc-300'
                          }`}>
                            {product.status}
                          </span>
                        </td>
                        <td className="p-4 text-right space-x-2">
                          <button
                            onClick={() => handleStartEdit(product)}
                            className="p-1.5 bg-zinc-100 hover:bg-black hover:text-white rounded-lg transition-colors cursor-pointer text-zinc-700"
                            title="Edit Style"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => {
                              if (confirm(`Remove ${product.name} from catalog?`)) {
                                onDeleteProduct(product.id);
                                onShowNotification('Product removed from active catalog.', 'info');
                              }
                            }}
                            className="p-1.5 bg-rose-50 hover:bg-rose-600 hover:text-white rounded-lg transition-colors cursor-pointer text-rose-600"
                            title="Delete Style"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ORDERS MANAGEMENT TAB */}
      {adminTab === 'orders' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center bg-zinc-50 p-4 rounded-2xl border border-zinc-200">
            <h3 className="text-base font-black text-zinc-900 uppercase tracking-tight flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-black" /> Customer Orders Management ({orders.length})
            </h3>

            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black uppercase text-zinc-500">Filter Status:</span>
              <select
                value={orderFilter}
                onChange={(e) => setOrderFilter(e.target.value)}
                className="bg-white border border-zinc-300 text-xs font-bold rounded-xl px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-black cursor-pointer"
              >
                {['All', 'Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-4">
            {orders
              .filter(o => orderFilter === 'All' || o.status === orderFilter)
              .map((order) => (
                <div key={order.id} className="bg-white rounded-2xl border border-zinc-200 shadow-2xs overflow-hidden p-6 space-y-4">
                  <div className="flex flex-wrap justify-between items-center gap-4 border-b border-zinc-200 pb-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-black text-black text-sm">{order.id}</span>
                        <span className={`text-[9px] uppercase font-black px-2.5 py-0.5 rounded-full border ${
                          order.status === 'Delivered' ? 'bg-emerald-50 text-emerald-800 border-emerald-200' :
                          order.status === 'Shipped' ? 'bg-blue-50 text-blue-800 border-blue-200' :
                          order.status === 'Cancelled' ? 'bg-rose-50 text-rose-800 border-rose-200' :
                          'bg-amber-50 text-amber-800 border-amber-200'
                        }`}>
                          {order.status}
                        </span>
                      </div>
                      <p className="text-[10px] text-zinc-500 font-medium mt-1">Placed on: {order.orderDate || 'July 2026'}</p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-[10px] font-black uppercase text-zinc-500">Update Status:</span>
                      <select
                        value={order.status}
                        onChange={(e: any) => {
                          onUpdateOrderStatus(order.id, e.target.value);
                          onShowNotification(`Order ${order.id} updated to ${e.target.value}.`, 'success');
                        }}
                        className="bg-zinc-50 border border-zinc-300 text-xs font-black rounded-xl px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-black cursor-pointer"
                      >
                        {['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map(st => (
                          <option key={st} value={st}>{st}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Customer shipping info & items */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-zinc-700">
                    <div>
                      <p className="font-black uppercase text-[9px] text-zinc-400 tracking-wider">Consignee Address</p>
                      <p className="font-black text-zinc-900 mt-1">{order.shippingAddress.fullName}</p>
                      <p className="text-zinc-500">{order.shippingAddress.addressLine1}</p>
                      <p className="text-zinc-500">{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}</p>
                      <p className="text-zinc-500 font-mono mt-1">Email: {order.shippingAddress.email}</p>
                    </div>

                    <div>
                      <p className="font-black uppercase text-[9px] text-zinc-400 tracking-wider">Order Items Summary</p>
                      <div className="mt-1 space-y-1">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex justify-between items-center bg-zinc-50 p-2 rounded-lg border border-zinc-200 text-xs">
                            <span className="font-semibold text-zinc-900">{item.productName} (x{item.quantity})</span>
                            <span className="font-mono font-bold text-black">${(item.price * item.quantity).toFixed(2)}</span>
                          </div>
                        ))}
                        <div className="pt-2 flex justify-between font-black text-zinc-900 text-sm">
                          <span>Grand Total:</span>
                          <span className="font-mono text-black">${order.totalAmount.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              ))}
          </div>
        </div>
      )}

      {/* MARKETING & PROMOTIONS TAB */}
      {adminTab === 'marketing' && (
        <div className="space-y-8">
          
          {/* Coupon Code Generator Section */}
          <div className="bg-white rounded-2xl border border-zinc-200 p-6 sm:p-8 space-y-6 shadow-2xs">
            <div className="border-b border-zinc-200 pb-4">
              <h3 className="text-base font-black text-zinc-900 uppercase tracking-tight flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-500" /> Active Discount Coupon Codes ({coupons.length})
              </h3>
              <p className="text-xs text-zinc-500 font-medium">Create and publish promotional codes for cart checkout discounts</p>
            </div>

            <form onSubmit={handleCreateCouponSubmit} className="flex flex-col sm:flex-row gap-3 items-end max-w-xl">
              <div className="flex-1 space-y-1 w-full">
                <label className="text-[10px] font-black uppercase text-zinc-500">Coupon Code</label>
                <input
                  type="text"
                  required
                  value={newCode}
                  onChange={(e) => setNewCode(e.target.value)}
                  placeholder="e.g. ANGEL20"
                  className="w-full bg-zinc-50 border border-zinc-300 rounded-xl px-3.5 py-2.5 font-mono font-bold uppercase focus:ring-1 focus:ring-black focus:outline-none text-xs"
                />
              </div>

              <div className="w-full sm:w-36 space-y-1">
                <label className="text-[10px] font-black uppercase text-zinc-500">Discount (%)</label>
                <input
                  type="number"
                  required
                  min={1}
                  max={90}
                  value={newDisc}
                  onChange={(e) => setNewDisc(parseInt(e.target.value) || 10)}
                  className="w-full bg-zinc-50 border border-zinc-300 rounded-xl px-3.5 py-2.5 font-mono font-bold focus:ring-1 focus:ring-black focus:outline-none text-xs"
                />
              </div>

              <button
                type="submit"
                className="bg-black hover:bg-zinc-800 text-white font-black text-xs uppercase tracking-wider px-5 py-2.5 rounded-xl cursor-pointer shadow-sm transition-colors shrink-0"
              >
                Activate Code
              </button>
            </form>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 pt-2">
              {coupons.map((c) => (
                <div key={c.code} className="bg-zinc-50 border border-zinc-200 rounded-xl p-4 flex justify-between items-center shadow-2xs">
                  <div>
                    <span className="font-mono font-black text-black text-sm block">{c.code}</span>
                    <span className="text-xs text-emerald-600 font-bold">{c.discount}% Discount Active</span>
                  </div>
                  {onDeleteCoupon && (
                    <button
                      onClick={() => {
                        onDeleteCoupon(c.code);
                        onShowNotification(`Coupon ${c.code} deleted.`, 'info');
                      }}
                      className="text-rose-600 hover:text-rose-800 p-1 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Hero Banner Manager */}
          <div className="bg-white rounded-2xl border border-zinc-200 p-6 sm:p-8 space-y-6 shadow-2xs">
            <div className="flex justify-between items-center border-b border-zinc-200 pb-4">
              <div>
                <h3 className="text-base font-black text-zinc-900 uppercase tracking-tight flex items-center gap-2">
                  <ImageIcon className="w-5 h-5 text-black" /> Promotional Hero Banner Manager
                </h3>
                <p className="text-xs text-zinc-500 font-medium">Control home carousel and hero marketing campaigns</p>
              </div>

              {!isAddingBanner && (
                <button
                  onClick={() => setIsAddingBanner(true)}
                  className="bg-black hover:bg-zinc-800 text-white font-black text-xs uppercase tracking-wider px-4 py-2 rounded-xl cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5 inline mr-1" /> New Banner
                </button>
              )}
            </div>

            {isAddingBanner && (
              <form onSubmit={handleCreateBannerSubmit} className="bg-zinc-50 border border-zinc-300 rounded-xl p-5 space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-black uppercase text-zinc-500 mb-1">Banner Headline</label>
                    <input
                      type="text"
                      required
                      value={bannerTitle}
                      onChange={(e) => setBannerTitle(e.target.value)}
                      placeholder="e.g. Autumn Orthotic Leather Line"
                      className="w-full bg-white border border-zinc-300 rounded-xl px-3.5 py-2 font-bold focus:ring-1 focus:ring-black focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-black uppercase text-zinc-500 mb-1">Sub-heading Tagline</label>
                    <input
                      type="text"
                      value={bannerSub}
                      onChange={(e) => setBannerSub(e.target.value)}
                      placeholder="e.g. Complimentary Express Delivery Included"
                      className="w-full bg-white border border-zinc-300 rounded-xl px-3.5 py-2 font-bold focus:ring-1 focus:ring-black focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-black uppercase text-zinc-500 mb-1">Background Image URL</label>
                  <input
                    type="text"
                    required
                    value={bannerImg}
                    onChange={(e) => setBannerImg(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full bg-white border border-zinc-300 rounded-xl px-3.5 py-2 font-mono text-xs focus:ring-1 focus:ring-black focus:outline-none"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsAddingBanner(false)}
                    className="px-4 py-2 text-xs font-black uppercase text-zinc-500 hover:text-black cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-black hover:bg-zinc-800 text-white font-black text-xs uppercase tracking-wider px-5 py-2 rounded-xl cursor-pointer"
                  >
                    Publish Banner
                  </button>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {banners.map((b) => (
                <div key={b.id} className="relative rounded-2xl overflow-hidden border border-zinc-200 group shadow-2xs h-40">
                  <img src={b.img} alt={b.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-5 flex flex-col justify-end text-white">
                    <span className="text-[9px] uppercase font-black tracking-widest text-[#FFCC00]">Active Campaign Banner</span>
                    <h4 className="text-base font-black uppercase tracking-tight">{b.title}</h4>
                    <p className="text-xs text-zinc-300 line-clamp-1">{b.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* CUSTOMERS LOG TAB */}
      {(adminTab === 'customers' || adminTab === 'users') && (
        <div className="space-y-6">
          
          {/* Customers Summary Bento Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-white p-5 rounded-2xl border border-zinc-200 shadow-2xs">
              <span className="text-[10px] font-black uppercase text-zinc-500 tracking-wider">Total Registered Users</span>
              <p className="text-2xl font-black text-zinc-900 mt-1">{users.length}</p>
              <span className="text-[10px] text-emerald-600 font-bold">Active Customer Accounts</span>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-zinc-200 shadow-2xs">
              <span className="text-[10px] font-black uppercase text-zinc-500 tracking-wider">Executive Administrators</span>
              <p className="text-2xl font-black text-zinc-900 mt-1">{users.filter(u => u.role === 'admin').length}</p>
              <span className="text-[10px] text-amber-600 font-bold">Verified Portal Access</span>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-zinc-200 shadow-2xs">
              <span className="text-[10px] font-black uppercase text-zinc-500 tracking-wider">Total Lifetime Orders</span>
              <p className="text-2xl font-black text-zinc-900 mt-1">{orders.length}</p>
              <span className="text-[10px] text-blue-600 font-bold">Recorded Transactions</span>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-zinc-200 overflow-hidden shadow-2xs space-y-4 p-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-zinc-200 pb-4 gap-4">
              <div>
                <h3 className="text-base font-black text-zinc-900 uppercase tracking-tight flex items-center gap-2">
                  <Users className="w-5 h-5 text-black" /> Registered Customer Accounts ({users.length})
                </h3>
                <p className="text-xs text-zinc-500 font-medium">Manage client profiles, access permissions, and account records</p>
              </div>
              <button
                onClick={() => {
                  let csv = "data:text/csv;charset=utf-8,User ID,Name,Email,Role\n";
                  users.forEach(u => { csv += `${u.id},"${u.name}",${u.email},${u.role}\n`; });
                  const uri = encodeURI(csv);
                  const a = document.createElement('a');
                  a.href = uri;
                  a.download = "AngelShoes_Customers_Export.csv";
                  a.click();
                  onShowNotification('Customer list exported to CSV', 'success');
                }}
                className="bg-black hover:bg-zinc-800 text-white px-4 py-2 text-xs font-black uppercase tracking-wider rounded-xl cursor-pointer flex items-center gap-1.5 transition-colors"
              >
                <Download className="w-3.5 h-3.5" /> Export Customers
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-zinc-50 text-zinc-500 font-black uppercase border-b border-zinc-200 text-[10px] tracking-wider">
                  <tr>
                    <th className="p-3">User ID</th>
                    <th className="p-3">Full Name</th>
                    <th className="p-3">Email Address</th>
                    <th className="p-3">Orders Placed</th>
                    <th className="p-3">Role Level</th>
                    <th className="p-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 font-medium">
                  {users.map((u) => {
                    const userOrdersCount = orders.filter(o => o.customerEmail?.toLowerCase() === u.email?.toLowerCase()).length;
                    return (
                      <tr key={u.id} className="hover:bg-zinc-50/60 transition-colors">
                        <td className="p-3 font-mono text-zinc-500">{u.id}</td>
                        <td className="p-3 font-black text-zinc-900">{u.name}</td>
                        <td className="p-3 text-zinc-600 font-mono">{u.email}</td>
                        <td className="p-3 font-mono font-bold text-zinc-900">{userOrdersCount} orders</td>
                        <td className="p-3">
                          <span className={`text-[9px] uppercase font-black px-2.5 py-0.5 rounded-full border ${
                            u.role === 'admin' ? 'bg-black text-[#FFCC00] border-black' : 'bg-zinc-100 text-zinc-700 border-zinc-200'
                          }`}>
                            {u.role}
                          </span>
                        </td>
                        <td className="p-3">
                          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                            Active Verified
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* REPORTS & ANALYTICS TAB */}
      {(adminTab === 'reports' || adminTab === 'analytics') && (
        <div className="space-y-8">
          
          <div className="bg-white rounded-2xl border border-zinc-200 p-6 sm:p-8 space-y-6 shadow-2xs">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-zinc-200 pb-4 gap-4">
              <div>
                <h3 className="text-base font-black text-zinc-900 uppercase tracking-tight flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-amber-500" /> Executive Analytics & Financial Reports
                </h3>
                <p className="text-xs text-zinc-500 font-medium">Comprehensive sales revenue, inventory turnover, and transaction ledgers</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    let csv = "data:text/csv;charset=utf-8,Order ID,Customer Email,Date,Status,Total Amount\n";
                    orders.forEach(o => { csv += `${o.id},${o.customerEmail || 'N/A'},${o.orderDate},${o.status},${o.totalAmount}\n`; });
                    const uri = encodeURI(csv);
                    const a = document.createElement('a');
                    a.href = uri;
                    a.download = "AngelShoes_Sales_Ledger.csv";
                    a.click();
                    onShowNotification('Sales report exported successfully!', 'success');
                  }}
                  className="bg-black hover:bg-zinc-800 text-white px-4 py-2 text-xs font-black uppercase tracking-wider rounded-xl cursor-pointer flex items-center gap-1.5 transition-colors shadow-sm"
                >
                  <Download className="w-3.5 h-3.5" /> Sales CSV
                </button>
                <button
                  onClick={() => {
                    let csv = "data:text/csv;charset=utf-8,Product ID,Name,Category,Price,Stock,Status\n";
                    products.forEach(p => { csv += `${p.id},"${p.name}",${p.category},${p.price},${p.stockQuantity},${p.status}\n`; });
                    const uri = encodeURI(csv);
                    const a = document.createElement('a');
                    a.href = uri;
                    a.download = "AngelShoes_Inventory_Audit.csv";
                    a.click();
                    onShowNotification('Inventory report exported successfully!', 'success');
                  }}
                  className="bg-zinc-100 hover:bg-zinc-200 text-zinc-900 border border-zinc-200 px-4 py-2 text-xs font-black uppercase tracking-wider rounded-xl cursor-pointer flex items-center gap-1.5 transition-colors"
                >
                  <FileText className="w-3.5 h-3.5" /> Inventory CSV
                </button>
              </div>
            </div>

            {/* Recharts Analytics Component */}
            <SalesStockAnalytics 
              products={products} 
              orders={orders} 
              totalSales={totalSales} 
            />

            {/* Category Performance Breakdown */}
            <div className="pt-4 space-y-4">
              <h4 className="text-sm font-black text-zinc-900 uppercase tracking-tight">Product Category Stock & Revenue Contribution</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                {['Casual', 'Running', 'Formal', 'Boots'].map(cat => {
                  const prodsInCat = products.filter(p => p.category === cat);
                  const catStockSum = prodsInCat.reduce((sum, p) => sum + p.stockQuantity, 0);
                  return (
                    <div key={cat} className="bg-zinc-50 border border-zinc-200 rounded-xl p-4 space-y-1">
                      <span className="text-[10px] font-black uppercase tracking-wider text-zinc-500">{cat} Footwear</span>
                      <p className="text-lg font-black text-zinc-900">{prodsInCat.length} Active Styles</p>
                      <p className="text-xs text-zinc-600 font-bold">{catStockSum} pairs in warehouse</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

        </div>
      )}

      {/* SETTINGS TAB */}
      {adminTab === 'settings' && (
        <div className="bg-white rounded-2xl border border-zinc-200 p-6 sm:p-8 space-y-8 shadow-2xs">
          <div className="border-b border-zinc-200 pb-4">
            <h3 className="text-base font-black text-zinc-900 uppercase tracking-tight flex items-center gap-2">
              <SettingsIcon className="w-5 h-5 text-black" /> Store & System Configuration
            </h3>
            <p className="text-xs text-zinc-500 font-medium">Manage general store information, security preferences, and system parameters</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* General Information */}
            <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-6 space-y-4">
              <h4 className="text-xs font-black uppercase tracking-wider text-zinc-900 flex items-center gap-2 border-b border-zinc-200 pb-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" /> Store Profile & Operations
              </h4>
              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-[10px] font-black uppercase text-zinc-500 mb-1">Store Name</label>
                  <input
                    type="text"
                    defaultValue="Angel Shoes"
                    className="w-full bg-white border border-zinc-300 rounded-xl px-3.5 py-2 font-bold text-zinc-900"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase text-zinc-500 mb-1">Support Contact Email</label>
                  <input
                    type="email"
                    defaultValue="support@angelshoes.com"
                    className="w-full bg-white border border-zinc-300 rounded-xl px-3.5 py-2 font-mono text-zinc-800"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase text-zinc-500 mb-1">Operating Currency</label>
                  <input
                    type="text"
                    defaultValue="USD ($)"
                    disabled
                    className="w-full bg-zinc-100 border border-zinc-200 rounded-xl px-3.5 py-2 font-bold text-zinc-600"
                  />
                </div>
              </div>
            </div>

            {/* Security & OTP Code Settings */}
            <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-6 space-y-4">
              <h4 className="text-xs font-black uppercase tracking-wider text-zinc-900 flex items-center gap-2 border-b border-zinc-200 pb-2">
                <Mail className="w-4 h-4 text-amber-500" /> Executive Security & Verification Settings
              </h4>
              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-[10px] font-black uppercase text-zinc-500 mb-1">Admin Verification OTP Recipient Email</label>
                  <input
                    type="email"
                    defaultValue="jerromemonsiger@gmail.com"
                    className="w-full bg-white border border-zinc-300 rounded-xl px-3.5 py-2 font-mono font-bold text-zinc-900"
                  />
                  <p className="text-[10px] text-zinc-500 font-medium mt-1">All admin portal OTP login dispatches are delivered to this address.</p>
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase text-zinc-500 mb-1">OTP Validity Expiry</label>
                  <input
                    type="text"
                    defaultValue="10 Minutes (Standard)"
                    disabled
                    className="w-full bg-zinc-100 border border-zinc-200 rounded-xl px-3.5 py-2 font-bold text-zinc-600"
                  />
                </div>
              </div>
            </div>

          </div>

          {/* Action Buttons & Reset */}
          <div className="pt-4 border-t border-zinc-200 flex flex-col sm:flex-row justify-between items-center gap-4">
            <button
              onClick={() => onShowNotification('Store settings saved successfully.', 'success')}
              className="bg-black hover:bg-zinc-800 text-white px-6 py-3 rounded-xl text-xs font-black uppercase tracking-wider cursor-pointer shadow-sm flex items-center gap-2 transition-all w-full sm:w-auto"
            >
              <Save className="w-4 h-4" /> Save Configuration
            </button>

            {onResetSandbox && (
              <button
                onClick={() => {
                  if (window.confirm('Are you sure you want to reset all sandbox inventory and orders data to factory defaults?')) {
                    onResetSandbox();
                  }
                }}
                className="bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 px-5 py-3 rounded-xl text-xs font-black uppercase tracking-wider cursor-pointer flex items-center gap-2 transition-all w-full sm:w-auto"
              >
                <RefreshCw className="w-4 h-4 text-rose-600" /> Reset Store Sandbox Data
              </button>
            )}
          </div>

        </div>
      )}

      {/* SALES OFFER COUPON CREATION MODAL */}
      {showCouponModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white text-zinc-900 rounded-2xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-zinc-200 relative max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setShowCouponModal(false)}
              className="absolute top-5 right-5 p-2 text-zinc-400 hover:text-black rounded-full hover:bg-zinc-100 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 border-b border-zinc-200 pb-4">
              <div className="p-3 bg-amber-500 text-black rounded-xl shadow-xs">
                <Ticket className="w-6 h-6 stroke-[2.5]" />
              </div>
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-amber-600 block">Promotional Campaigns</span>
                <h3 className="text-xl font-black text-zinc-900 uppercase tracking-tight">Create Sales Offer Coupon Code</h3>
              </div>
            </div>

            <p className="text-xs text-zinc-600 font-medium leading-relaxed">
              Generate custom sales coupons or select a quick offer preset. Customers can enter these codes at checkout for instant order discounts.
            </p>

            {/* Quick Preset Offers */}
            <div className="space-y-2">
              <label className="block text-[10px] font-black uppercase text-zinc-500">Quick Preset Offers</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { label: '10% Welcome', code: 'WELCOME10', disc: 10 },
                  { label: '15% Seasonal', code: 'SEASONAL15', disc: 15 },
                  { label: '25% Flash Sale', code: 'FLASH25', disc: 25 },
                  { label: '50% VIP Offer', code: 'VIP50', disc: 50 }
                ].map((preset) => (
                  <button
                    key={preset.code}
                    type="button"
                    onClick={() => {
                      setNewCode(preset.code);
                      setNewDisc(preset.disc);
                    }}
                    className="p-2.5 bg-zinc-50 hover:bg-amber-50 hover:border-amber-400 border border-zinc-200 rounded-xl text-left transition-all cursor-pointer group"
                  >
                    <div className="text-[10px] font-black text-zinc-400 group-hover:text-amber-700 uppercase">{preset.label}</div>
                    <div className="text-xs font-mono font-black text-zinc-900 group-hover:text-black mt-0.5">{preset.code}</div>
                    <div className="text-[10px] font-bold text-emerald-600">{preset.disc}% OFF</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Form */}
            <form onSubmit={(e) => {
              handleCreateCouponSubmit(e);
              setShowCouponModal(false);
            }} className="space-y-4 pt-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black uppercase text-zinc-500 mb-1">Coupon Promo Code</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      required
                      value={newCode}
                      onChange={(e) => setNewCode(e.target.value.toUpperCase())}
                      placeholder="e.g. ANGEL20"
                      className="w-full bg-zinc-50 border border-zinc-300 rounded-xl px-3.5 py-2 font-mono font-bold text-xs uppercase focus:ring-1 focus:ring-black focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const gen = 'OFFER' + Math.floor(10 + Math.random() * 90);
                        setNewCode(gen);
                      }}
                      className="bg-zinc-200 hover:bg-zinc-300 text-zinc-900 px-3 py-2 text-[10px] font-black uppercase rounded-xl cursor-pointer shrink-0"
                    >
                      Auto Code
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-black uppercase text-zinc-500 mb-1">
                    Discount Percentage ({newDisc}%)
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      type="range"
                      min="5"
                      max="80"
                      step="5"
                      value={newDisc}
                      onChange={(e) => setNewDisc(Number(e.target.value))}
                      className="w-full accent-black cursor-pointer"
                    />
                    <span className="font-mono text-xs font-black bg-emerald-100 text-emerald-900 px-2.5 py-1 rounded-lg shrink-0">
                      {newDisc}%
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-zinc-200">
                <button
                  type="button"
                  onClick={() => setShowCouponModal(false)}
                  className="px-5 py-2.5 text-xs font-black uppercase text-zinc-500 hover:text-black cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-amber-500 hover:bg-amber-600 text-black font-black text-xs uppercase tracking-wider px-6 py-2.5 rounded-xl cursor-pointer shadow-md transition-all flex items-center gap-2"
                >
                  <Gift className="w-4 h-4" /> Activate Sales Offer Coupon
                </button>
              </div>
            </form>

            {/* Active Coupons List */}
            <div className="space-y-3 pt-4 border-t border-zinc-200">
              <h4 className="text-xs font-black uppercase tracking-wider text-zinc-900 flex items-center justify-between">
                <span>Active Sales Coupons ({coupons.length})</span>
                <span className="text-[10px] text-zinc-500 font-medium">Ready for Checkout</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-48 overflow-y-auto">
                {coupons.map((c) => {
                  const discPct = Math.round(c.discount > 1 ? c.discount : c.discount * 100);
                  return (
                    <div key={c.code} className="bg-zinc-50 border border-zinc-200 rounded-xl p-3 flex justify-between items-center shadow-2xs">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-black text-black text-xs">{c.code}</span>
                          <button
                            type="button"
                            onClick={() => {
                              navigator.clipboard.writeText(c.code);
                              onShowNotification(`Copied coupon code ${c.code} to clipboard!`, 'info');
                            }}
                            className="p-1 text-zinc-400 hover:text-black rounded transition-colors cursor-pointer"
                            title="Copy Code"
                          >
                            <Copy className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="text-[11px] text-emerald-600 font-bold block mt-0.5">{discPct}% OFF Sales Offer</span>
                      </div>
                      {onDeleteCoupon && (
                        <button
                          type="button"
                          onClick={() => {
                            onDeleteCoupon(c.code);
                            onShowNotification(`Coupon ${c.code} deleted.`, 'info');
                          }}
                          className="text-rose-600 hover:text-rose-800 p-1.5 cursor-pointer hover:bg-rose-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
