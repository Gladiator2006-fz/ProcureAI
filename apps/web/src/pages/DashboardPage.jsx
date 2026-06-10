import { useNavigate } from "react-router-dom";
import { 
  Send, 
  Plus, 
  BarChart3, 
  Wallet, 
  TrendingUp, 
  ChevronRight,
  Home,
  Sparkles,
  ArrowUpRight,
  ArrowDownLeft
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";

export default function DashboardPage() {
  const navigate = useNavigate();

  // Chart Data
  const spendingData = [
    { name: "Jan", value: 40000 },
    { name: "Feb", value: 30000 },
    { name: "Mar", value: 50000 },
    { name: "Apr", value: 45000 },
    { name: "May", value: 60000 },
    { name: "Jun", value: 55000 },
  ];

  // Quick Actions
  const actions = [
    { 
      icon: Plus, 
      label: "New Order", 
      path: "/create-order",
      gradient: "from-violet-500 to-purple-600"
    },
    { 
      icon: Wallet, 
      label: "Wallet",
      gradient: "from-blue-500 to-cyan-500"
    },
    { 
      icon: BarChart3, 
      label: "Analytics",
      gradient: "from-orange-500 to-amber-500"
    },
    { 
      icon: Send, 
      label: "AI Assistant", 
      path: "/ai",
      gradient: "from-pink-500 to-rose-500"
    },
  ];

  // Recent Transactions
  const transactions = [
    { 
      name: "MacBook Pro", 
      vendor: "Apple Store", 
      price: "₹1,50,000",
      type: "expense",
      date: "Today",
      icon: "💻"
    },
    { 
      name: "Office Supplies", 
      vendor: "Amazon Business", 
      price: "₹12,500",
      type: "expense",
      date: "Yesterday",
      icon: "📦"
    },
    { 
      name: "Refund Received", 
      vendor: "Vendor Refund", 
      price: "₹5,000",
      type: "credit",
      date: "2 days ago",
      icon: "💰"
    },
  ];

  // Custom Tooltip for Chart
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-gray-900/95 backdrop-blur-xl px-4 py-3 rounded-xl border border-white/10 shadow-2xl">
          <p className="text-gray-400 text-xs mb-1">{label}</p>
          <p className="text-white font-semibold">
            ₹{payload[0].value.toLocaleString('en-IN')}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white overflow-x-hidden">
      
      {/* ═══════════════════════════════════════════════════════════
          BACKGROUND GRADIENT EFFECTS
      ═══════════════════════════════════════════════════════════ */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[128px]" />
        <div className="absolute top-1/3 right-0 w-80 h-80 bg-blue-600/15 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 left-0 w-72 h-72 bg-indigo-600/10 rounded-full blur-[100px]" />
      </div>

      {/* ═══════════════════════════════════════════════════════════
          MAIN CONTENT
      ═══════════════════════════════════════════════════════════ */}
      <div className="relative z-10 px-5 py-6 pb-28">
        
        {/* ─────────────────────────────────────────────────────────
            HEADER
        ───────────────────────────────────────────────────────── */}
        <header className="flex justify-between items-center mb-8">
          <div>
            <p className="text-gray-400 text-sm">Good Morning</p>
            <h1 className="text-xl font-bold mt-0.5">Faizan Ahmad</h1>
          </div>
          
          {/* Profile Avatar */}
          <div className="relative">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 via-violet-500 to-indigo-600 p-[2px]">
              <div className="w-full h-full rounded-full bg-[#0a0a0f] flex items-center justify-center">
                <span className="text-lg font-semibold bg-gradient-to-br from-purple-400 to-indigo-400 bg-clip-text text-transparent">
                  FA
                </span>
              </div>
            </div>
            {/* Online indicator */}
            <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-[#0a0a0f]" />
          </div>
        </header>

        {/* ─────────────────────────────────────────────────────────
            BALANCE CARD (Premium Glassmorphism)
        ───────────────────────────────────────────────────────── */}
        <section className="relative mb-8">
          <div className="relative overflow-hidden rounded-3xl">
            {/* Card Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700" />
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iYSIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVHJhbnNmb3JtPSJyb3RhdGUoNDUpIj48cGF0aCBkPSJNLTEwIDMwaDYwdjJoLTYweiIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3QgZmlsbD0idXJsKCNhKSIgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIvPjwvc3ZnPg==')] opacity-50" />
            
            {/* Decorative circles */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-white/5 rounded-full blur-xl" />
            
            {/* Card Content */}
            <div className="relative p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <Wallet size={16} />
                  </div>
                  <span className="text-white/80 text-sm font-medium">Total Spend</span>
                </div>
                <div className="flex items-center gap-1 bg-emerald-500/20 px-2.5 py-1 rounded-full">
                  <TrendingUp size={12} className="text-emerald-400" />
                  <span className="text-emerald-400 text-xs font-medium">+12.5%</span>
                </div>
              </div>
              
              <h2 className="text-4xl font-bold tracking-tight mb-1">
                ₹1,20,000
              </h2>
              <p className="text-white/60 text-sm">This month</p>
              
              {/* Action Buttons */}
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => navigate("/create-order")}
                  className="flex-1 bg-white text-gray-900 py-3 px-4 rounded-xl font-semibold text-sm
                           flex items-center justify-center gap-2
                           hover:bg-gray-100 active:scale-[0.98] transition-all duration-200"
                >
                  <Plus size={18} />
                  New Order
                </button>
                <button
                  className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl
                           flex items-center justify-center
                           hover:bg-white/30 active:scale-95 transition-all duration-200"
                >
                  <Sparkles size={20} />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ─────────────────────────────────────────────────────────
            QUICK ACTIONS GRID
        ───────────────────────────────────────────────────────── */}
        <section className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Quick Actions</h3>
            <button className="text-purple-400 text-sm font-medium flex items-center gap-1">
              See all <ChevronRight size={16} />
            </button>
          </div>
          
          <div className="grid grid-cols-4 gap-3">
            {actions.map((item, i) => (
              <button
                key={i}
                onClick={() => item.path && navigate(item.path)}
                className="group flex flex-col items-center p-4 rounded-2xl
                         bg-white/[0.03] border border-white/[0.05]
                         hover:bg-white/[0.06] hover:border-white/10
                         active:scale-95 transition-all duration-200"
              >
                <div className={`w-12 h-12 mb-3 rounded-2xl bg-gradient-to-br ${item.gradient}
                              flex items-center justify-center shadow-lg
                              group-hover:scale-110 transition-transform duration-200`}>
                  <item.icon size={22} className="text-white" />
                </div>
                <p className="text-xs text-gray-400 font-medium text-center leading-tight">
                  {item.label}
                </p>
              </button>
            ))}
          </div>
        </section>

        {/* ─────────────────────────────────────────────────────────
            SPENDING CHART
        ───────────────────────────────────────────────────────── */}
        <section className="mb-8">
          <div className="bg-white/[0.03] border border-white/[0.05] rounded-3xl p-5">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold">Spending Overview</h3>
                <p className="text-gray-500 text-sm mt-0.5">Last 6 months</p>
              </div>
              <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-lg">
                <div className="w-2 h-2 rounded-full bg-purple-500" />
                <span className="text-xs text-gray-400">Expenses</span>
              </div>
            </div>
            
            <ResponsiveContainer width="100%" height={180}>
              <AreaChart data={spendingData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis 
                  dataKey="name" 
                  stroke="#444" 
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis 
                  stroke="#444" 
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `${value/1000}k`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#8b5cf6"
                  strokeWidth={2.5}
                  fill="url(#colorValue)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* ─────────────────────────────────────────────────────────
            RECENT TRANSACTIONS
        ───────────────────────────────────────────────────────── */}
        <section className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Recent Transactions</h3>
            <button className="text-purple-400 text-sm font-medium flex items-center gap-1">
              View all <ChevronRight size={16} />
            </button>
          </div>
          
          <div className="space-y-3">
            {transactions.map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-4 p-4 rounded-2xl
                         bg-white/[0.03] border border-white/[0.05]
                         hover:bg-white/[0.05] transition-all duration-200
                         cursor-pointer group"
              >
                {/* Icon */}
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-2xl">
                  {item.icon}
                </div>
                
                {/* Details */}
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm truncate">{item.name}</p>
                  <p className="text-gray-500 text-xs mt-0.5">{item.vendor}</p>
                </div>
                
                {/* Amount & Date */}
                <div className="text-right">
                  <p className={`font-semibold text-sm flex items-center gap-1 justify-end
                              ${item.type === 'credit' ? 'text-emerald-400' : 'text-white'}`}>
                    {item.type === 'credit' ? (
                      <ArrowDownLeft size={14} />
                    ) : (
                      <ArrowUpRight size={14} className="text-gray-500" />
                    )}
                    {item.price}
                  </p>
                  <p className="text-gray-600 text-xs mt-0.5">{item.date}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>

      {/* ═══════════════════════════════════════════════════════════
          BOTTOM NAVIGATION (Premium Style)
      ═══════════════════════════════════════════════════════════ */}
      <nav className="fixed bottom-0 left-0 right-0 z-50">
        {/* Blur backdrop */}
        <div className="absolute inset-0 bg-[#0a0a0f]/80 backdrop-blur-2xl border-t border-white/[0.05]" />
        
        <div className="relative flex items-center justify-around px-6 py-4">
          {/* Home - Active */}
          <button className="flex flex-col items-center gap-1 group">
            <div className="relative">
              <div className="absolute inset-0 bg-purple-500 blur-lg opacity-50" />
              <div className="relative w-10 h-10 bg-gradient-to-br from-purple-500 to-violet-600 rounded-xl flex items-center justify-center">
                <Home size={20} />
              </div>
            </div>
            <span className="text-xs font-medium text-purple-400">Home</span>
          </button>
          
          {/* Order */}
          <button 
            onClick={() => navigate("/create-order")}
            className="flex flex-col items-center gap-1 group"
          >
            <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center
                          group-hover:bg-white/10 group-active:scale-95 transition-all">
              <Plus size={20} className="text-gray-400 group-hover:text-white transition-colors" />
            </div>
            <span className="text-xs font-medium text-gray-500 group-hover:text-gray-300">Order</span>
          </button>
          
          {/* AI */}
          <button 
            onClick={() => navigate("/ai")}
            className="flex flex-col items-center gap-1 group"
          >
            <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center
                          group-hover:bg-white/10 group-active:scale-95 transition-all">
              <Sparkles size={20} className="text-gray-400 group-hover:text-white transition-colors" />
            </div>
            <span className="text-xs font-medium text-gray-500 group-hover:text-gray-300">AI</span>
          </button>
          
          {/* Analytics */}
          <button className="flex flex-col items-center gap-1 group">
            <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center
                          group-hover:bg-white/10 group-active:scale-95 transition-all">
              <BarChart3 size={20} className="text-gray-400 group-hover:text-white transition-colors" />
            </div>
            <span className="text-xs font-medium text-gray-500 group-hover:text-gray-300">Stats</span>
          </button>
        </div>
        
        {/* Home indicator bar */}
        <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-32 h-1 bg-white/20 rounded-full" />
      </nav>
    </div>
  );
}
