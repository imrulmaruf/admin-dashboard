import { useState, useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addOrder } from "./ordersSlice";
import { setToast } from "../ui/uiSlice";
import Button from "../components/Button";
import Input from "../components/Input";
import Badge from "../components/Badge";
import Table from "../components/Table";
import Skeleton from "../components/Skeleton";
import { 
  UserIcon, 
  PlusIcon, 
  MagnifyingGlassIcon,
  ArrowTrendingUpIcon,
  ShoppingBagIcon
} from '@heroicons/react/24/outline';

export default function Orders() {
  const dispatch = useDispatch();
  const orders = useSelector((state) => state.orders.orders);
  const [search, setSearch] = useState("");

  const filteredOrders = useMemo(() => {
    if (!search.trim()) return orders;
    return orders.filter(order =>
      order.customerName.toLowerCase().includes(search.toLowerCase())
    );
  }, [orders, search]);

  const columns = [
    { 
      key: "id", 
      label: "Order ID", 
      className: "w-32",
      render: row => (
        <div className="px-4 py-2 bg-gradient-to-r from-slate-100/50 to-slate-200/50 backdrop-blur-sm rounded-2xl font-mono text-sm font-bold text-slate-800 border border-slate-200/50 shadow-sm">
          #{row.id.toString().slice(-6)}
        </div>
      )
    },
    { 
      key: "customerName", 
      label: "Customer", 
      className: "w-80",
      render: row => (
        <div className="flex items-center space-x-4 group">
          <div className="relative">
            <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-3xl flex items-center justify-center shadow-2xl ring-2 ring-white/20 group-hover:scale-105 transition-all duration-300 hover:shadow-emerald-500/25">
              <UserIcon className="w-7 h-7 text-white drop-shadow-sm" />
            </div>
            <div className="absolute -top-1 -right-1 w-6 h-6 bg-emerald-400 rounded-full flex items-center justify-center shadow-lg animate-pulse">
              <span className="text-xs font-bold text-white">✓</span>
            </div>
          </div>
          <div>
            <p className="font-bold text-lg text-slate-900 group-hover:text-indigo-600 transition-colors">{row.customerName}</p>
            <p className="text-sm text-slate-500">Premium Customer</p>
          </div>
        </div>
      )
    },
    { 
      key: "totalPrice", 
      label: "Total", 
      className: "w-40 text-right",
      render: row => (
        <div className="flex flex-col items-end">
          <div className="text-3xl font-black bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-600 bg-clip-text text-transparent drop-shadow-lg">
            ${row.totalPrice.toLocaleString()}
          </div>
          <div className="flex items-center space-x-1 text-sm text-emerald-600 font-semibold">
            <ArrowTrendingUpIcon className="w-4 h-4" />
            <span>+12% vs last month</span>
          </div>
        </div>
      )
    },
    { 
      key: "status", 
      label: "Status", 
      className: "w-32",
      render: row => (
        <Badge 
          type={row.status}
          className="px-4 py-2 text-sm font-bold shadow-lg backdrop-blur-sm border border-white/20"
        >
          {row.status.toUpperCase()}
        </Badge>
      )
    },
    { 
      key: "createdAt", 
      label: "Date", 
      className: "w-40",
      render: row => (
        <div className="text-right">
          <p className="font-semibold text-slate-900">
            {new Date(row.createdAt).toLocaleDateString('en-US', { 
              year: 'numeric', 
              month: 'short', 
              day: 'numeric' 
            })}
          </p>
          <p className="text-sm text-slate-500">
            {new Date(row.createdAt).toLocaleTimeString('en-US', { 
              hour: 'numeric', 
              minute: '2-digit' 
            })}
          </p>
        </div>
      )
    },
  ];

  const handleAddOrder = () => {
    const newOrder = {
      id: Math.floor(Math.random() * 100000),
      customerName: "New Customer",
      totalPrice: 0,
      status: "pending",
      createdAt: new Date().toISOString(),
    };
    dispatch(addOrder(newOrder));
    dispatch(setToast({ type: "success", message: "Order added successfully!" }));
  };

  const stats = [
    { label: "Total Orders", value: orders.length, change: "+23%", icon: ShoppingBagIcon, color: "from-blue-500 to-indigo-600" },
    { label: "Revenue", value: `$${orders.reduce((sum, order) => sum + order.totalPrice, 0).toLocaleString()}`, change: "+18%", icon: ArrowTrendingUpIcon, color: "from-emerald-500 to-teal-600" },
    { label: "Pending", value: orders.filter(o => o.status === 'pending').length, change: "-2%", icon: UserIcon, color: "from-orange-500 to-amber-600" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-r from-purple-300/30 to-pink-300/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-r from-emerald-300/30 to-teal-300/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-72 h-72 bg-gradient-to-r from-indigo-300/30 to-blue-300/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      <div className="pt-24 pb-12 px-6 max-w-7xl mx-auto relative z-10 space-y-12">
        {/* Header with Stats */}
        <div className="space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
            <div>
              <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 bg-opacity-10 backdrop-blur-sm rounded-2xl border border-emerald-200/50 mb-4">
                <ShoppingBagIcon className="w-5 h-5 text-emerald-600 mr-2" />
                <span className="text-sm font-semibold text-emerald-800">Live Orders Dashboard</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-black bg-gradient-to-r from-slate-900 via-gray-900 to-slate-700 bg-clip-text text-transparent leading-tight">
                Orders
                <span className="block bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent mt-2 text-3xl">Dashboard</span>
              </h1>
            </div>
            <Button 
              variant="primary" 
              onClick={handleAddOrder}
              className="group shadow-2xl hover:shadow-emerald-500/25 transform hover:-translate-y-1 transition-all duration-300 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold py-6 px-8 rounded-3xl h-fit"
            >
              <PlusIcon className="w-6 h-6 mr-2 group-hover:rotate-12 transition-transform duration-300" />
              Add New Order
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stats.map((stat, index) => (
              <div 
                key={stat.label}
                className="group bg-white/70 backdrop-blur-xl rounded-3xl p-8 border border-white/50 shadow-2xl hover:shadow-3xl hover:shadow-emerald-500/20 transition-all duration-500 hover:-translate-y-2"
              >
                <div className="flex items-center justify-between">
                  <div className="p-4 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl group-hover:scale-110 transition-all duration-300">
                    <stat.icon className="w-8 h-8 text-emerald-600" />
                  </div>
                  <div className={`text-xs font-bold px-3 py-1 rounded-full bg-gradient-to-r ${stat.color} bg-opacity-10 text-transparent bg-clip-text border border-white/20`}>
                    {stat.change}
                  </div>
                </div>
                <div className="mt-6">
                  <p className="text-3xl font-black text-slate-900 mb-1">{stat.value}</p>
                  <p className="text-slate-600 font-semibold">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Search & Table */}
        <div className="space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="relative flex-1 max-w-md">
              <MagnifyingGlassIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-400 pointer-events-none" />
              <Input 
                placeholder="Search customers, orders..." 
                className="pl-12 pr-6 py-5 bg-white/70 backdrop-blur-sm border-2 border-slate-200/50 rounded-3xl shadow-xl focus:border-emerald-400 focus:ring-emerald-400/50 font-semibold text-lg min-w-[300px] hover:shadow-2xl transition-all duration-300"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-3xl rounded-4xl shadow-2xl border border-white/50 overflow-hidden">
            <Table
              columns={columns}
              data={filteredOrders}
              loading={false}
              emptyState={
                <div className="py-24 text-center">
                  <ShoppingBagIcon className="w-24 h-24 text-slate-300 mx-auto mb-6" />
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">No orders yet</h3>
                  <p className="text-slate-500 mb-8 max-w-md mx-auto">Your orders will appear here once created. Start by adding your first order!</p>
                  <Button 
                    variant="primary" 
                    onClick={handleAddOrder}
                    className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 shadow-2xl"
                  >
                    Create First Order
                  </Button>
                </div>
              }
              className="shadow-none border-none"
            />
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}
