import { useState, useMemo, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addOrder } from "./ordersSlice";
import { setToast } from "../ui/uiSlice";
import Button from "../components/Button";
import Input from "../components/Input";
import Badge from "../components/Badge";
import Table from "../components/Table";
import { 
  UserIcon, 
  PlusIcon, 
  MagnifyingGlassIcon,
  ArrowTrendingUpIcon,
  ShoppingBagIcon
} from '@heroicons/react/24/outline';
import { useLocation } from "react-router-dom";

export default function Orders() {
  const dispatch = useDispatch();
  const orders = useSelector((state) => state.orders.orders);
  const location = useLocation();

  const [search, setSearch] = useState("");
  const [newOrderProduct, setNewOrderProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [customerName, setCustomerName] = useState("");

  // Prefill product if navigated from Products page
  useEffect(() => {
    if (location.state?.product) {
      setNewOrderProduct(location.state.product);
      setQuantity(1);
      setCustomerName("");
    }
  }, [location.state]);

  const handleConfirmOrder = () => {
    if (!customerName.trim() || !newOrderProduct || quantity <= 0) {
      dispatch(setToast({ type: "error", message: "Please fill all order fields" }));
      return;
    }

    const totalPrice = newOrderProduct.price * quantity;
    const newOrder = {
      id: Math.floor(Math.random() * 100000),
      customerName,
      product: newOrderProduct.title,
      quantity,
      totalPrice,
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    dispatch(addOrder(newOrder));
    dispatch(setToast({ type: "success", message: "Order added successfully!" }));

    setNewOrderProduct(null);
    setCustomerName("");
    setQuantity(1);
  };

  const filteredOrders = useMemo(() => {
    if (!search.trim()) return orders;
    return orders.filter(order =>
      order.customerName.toLowerCase().includes(search.toLowerCase())
    );
  }, [orders, search]);

  const columns = [
    { key: "id", label: "Order ID", render: row => <div>#{row.id.toString().slice(-6)}</div> },
    { key: "customerName", label: "Customer", render: row => (
        <div className="flex items-center space-x-4">
          <div className="w-14 h-14 bg-indigo-500 rounded-full flex items-center justify-center text-white">
            <UserIcon className="w-6 h-6" />
          </div>
          <div>
            <p className="font-bold text-lg">{row.customerName}</p>
            <p className="text-sm text-gray-500">Premium Customer</p>
          </div>
        </div>
      )
    },
    { key: "product", label: "Product", render: row => <div>{row.product}</div> },
    { key: "quantity", label: "Qty", render: row => <div>{row.quantity}</div> },
    { key: "totalPrice", label: "Total", render: row => <div className="font-bold">${row.totalPrice.toLocaleString()}</div> },
    { key: "status", label: "Status", render: row => <Badge type={row.status}>{row.status.toUpperCase()}</Badge> },
    { key: "createdAt", label: "Date", render: row => <div>{new Date(row.createdAt).toLocaleString()}</div> },
  ];

  const stats = [
    { label: "Total Orders", value: orders.length, change: "+23%", icon: ShoppingBagIcon },
    { label: "Revenue", value: `$${orders.reduce((sum, o) => sum + o.totalPrice, 0).toLocaleString()}`, change: "+18%", icon: ArrowTrendingUpIcon },
    { label: "Pending", value: orders.filter(o => o.status === 'pending').length, change: "-2%", icon: UserIcon },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 relative">
      <div className=" px-6 max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-4xl font-black">Orders Dashboard</h1>
          <Button variant="primary" onClick={() => setNewOrderProduct({ title: "Custom Product", price: 0 })}>
            <PlusIcon className="w-5 h-5 mr-2"/> Add New Order
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map(stat => (
            <div key={stat.label} className="p-6 bg-white/70 backdrop-blur-xl rounded-2xl shadow-lg">
              <div className="flex justify-between items-center">
                <stat.icon className="w-8 h-8 text-gray-600"/>
                <span className="text-xs font-bold px-2 py-1 rounded-full">{stat.change}</span>
              </div>
              <p className="mt-4 text-2xl font-bold">{stat.value}</p>
              <p className="text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* New Order Form */}
        {newOrderProduct && (
          <div className="p-6 bg-white/80 backdrop-blur-xl rounded-2xl shadow-2xl mt-6 space-y-4">
            <h2 className="text-xl font-bold">New Order: {newOrderProduct.title}</h2>
            <Input placeholder="Customer Name" value={customerName} onChange={e => setCustomerName(e.target.value)} />
            <Input type="number" min={1} placeholder="Quantity" value={quantity} onChange={e => setQuantity(Number(e.target.value))} />
            <p>Unit Price: ${newOrderProduct.price}</p>
            <p>Total: ${newOrderProduct.price * quantity}</p>
            <div className="flex gap-4">
              <Button variant="outline" onClick={() => setNewOrderProduct(null)}>Cancel</Button>
              <Button variant="success" onClick={handleConfirmOrder}>Confirm Order</Button>
            </div>
          </div>
        )}

        {/* Search */}
        <div className="flex justify-end mt-6">
          <div className="relative">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"/>
            <Input placeholder="Search customers..." className="pl-10" value={search} onChange={e => setSearch(e.target.value)} />
          </div>
        </div>

        {/* Orders Table */}
        <div className="bg-white/80 backdrop-blur-3xl rounded-2xl shadow-2xl border border-white/50 overflow-hidden mt-6">
          <Table columns={columns} data={filteredOrders} emptyState="No orders yet" />
        </div>
      </div>
    </div>
  );
}
