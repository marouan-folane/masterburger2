"use client";

import { useState, useEffect } from "react";
import { Search, Filter, Eye, Trash2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { OrderModal } from "./OrderModal";

export default function AdminOrders() {
    const [orders, setOrders] = useState<any[]>([]);
    const [drivers, setDrivers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("All Status");
    const [selectedOrder, setSelectedOrder] = useState<any | null>(null);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            setLoading(true);
            const [ordersData, driversData] = await Promise.all([
                api.getOrders(),
                api.getDrivers()
            ]);
            setOrders(ordersData);
            setDrivers(driversData);
        } catch (err) {
            console.error("Failed to load data:", err);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusChange = async (id: number, newStatus: string) => {
        try {
            await api.updateOrderStatus(id, newStatus);
            setOrders(orders.map(o => o.id === id ? { ...o, status: newStatus } : o));
        } catch (err) {
            alert("Failed to update status");
        }
    };

    const handleDriverAssignment = async (orderId: number, driverId: string) => {
        try {
            await api.assignDriverToOrder(orderId, parseInt(driverId));
            setOrders(orders.map(o => o.id === orderId ? { ...o, driver_id: parseInt(driverId) } : o));
        } catch (err) {
            alert("Failed to assign driver");
        }
    };

    const handleDeleteOrder = async (orderId: number) => {
        if (!confirm('Are you sure you want to delete this order?')) return;
        try {
            await api.deleteOrder(orderId);
            setOrders(orders.filter(o => o.id !== orderId));
        } catch (err) {
            alert("Failed to delete order");
        }
    };

    const filteredOrders = orders.filter(order => {
        const matchesSearch = (order.customer_name?.toLowerCase().includes(searchTerm.toLowerCase())) ||
            (order.order_number?.toLowerCase().includes(searchTerm.toLowerCase()));
        const matchesStatus = statusFilter === "All Status" || order.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-navy-900">Orders Management</h1>
                    <p className="text-gray-500">Track and manage customer orders.</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" className="gap-2">
                        <Filter className="w-4 h-4" /> Filter
                    </Button>
                    <Button className="bg-navy-900 text-white hover:bg-navy-800">
                        Export Orders
                    </Button>
                </div>
            </div>

            {/* Search & Filter Bar */}
            <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search orders..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-navy-900/20 focus:border-navy-900 transition-all"
                    />
                </div>
                <select
                    className="px-4 py-2 rounded-lg border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-navy-900/20"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                >
                    <option>All Status</option>
                    <option>Preparing</option>
                    <option>Delivered</option>
                    <option>Cancelled</option>
                </select>
            </div>

            {/* Orders Table */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-20">
                            <Loader2 className="w-10 h-10 text-navy-900 animate-spin mb-4" />
                            <p className="text-gray-500">Loading orders...</p>
                        </div>
                    ) : (
                        <table className="w-full text-sm text-left">
                            <thead className="bg-gray-50 text-gray-500 font-medium border-b border-gray-100">
                                <tr>
                                    <th className="px-6 py-4">Order ID</th>
                                    <th className="px-6 py-4">Date</th>
                                    <th className="px-6 py-4">Customer</th>
                                    <th className="px-6 py-4">Type</th>
                                    <th className="px-6 py-4">Phone</th>
                                    <th className="px-6 py-4">Total</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4">Driver</th>
                                    <th className="px-6 py-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {filteredOrders.map((order) => (
                                    <tr key={order.id} className="hover:bg-gray-50 transition-colors group">
                                        <td className="px-6 py-4 font-medium text-navy-900">{order.order_number}</td>
                                        <td className="px-6 py-4 text-gray-500 text-xs">
                                            {new Date(order.created_at).toLocaleString()}
                                        </td>
                                        <td className="px-6 py-4 font-medium text-navy-900">{order.customer_name}</td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${order.order_type === 'Livraison' ? 'bg-orange-100 text-orange-600' : 'bg-navy-100 text-navy-900'}`}>
                                                {order.order_type || 'Emporter'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-gray-500 text-xs">{order.phone || 'N/A'}</td>
                                        <td className="px-6 py-4 font-bold text-navy-900">{order.total_amount} DH</td>
                                        <td className="px-6 py-4 text-xs font-medium">
                                            <select
                                                value={order.status}
                                                onChange={(e) => handleStatusChange(order.id, e.target.value)}
                                                className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border-none appearance-none cursor-pointer focus:ring-0 ${order.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                                                    order.status === 'Preparing' ? 'bg-blue-100 text-blue-800' :
                                                        order.status === 'Shipping' ? 'bg-orange-100 text-orange-800' :
                                                            'bg-red-100 text-red-800'
                                                    }`}>
                                                <option value="Preparing">Preparing</option>
                                                <option value="Shipping">Shipping</option>
                                                <option value="Delivered">Delivered</option>
                                                <option value="Cancelled">Cancelled</option>
                                            </select>
                                        </td>
                                        <td className="px-6 py-4">
                                            <select
                                                disabled={order.order_type === 'Emporter'}
                                                value={order.driver_id || ""}
                                                onChange={(e) => handleDriverAssignment(order.id, e.target.value)}
                                                className={`text-[10px] bg-gray-50 border-none rounded-lg focus:ring-0 cursor-pointer ${order.order_type === 'Emporter' ? 'opacity-30' : ''}`}
                                            >
                                                <option value="">{order.order_type === 'Emporter' ? 'No Driver' : 'Assign Driver'}</option>
                                                {drivers.map(driver => (
                                                    <option key={driver.id} value={driver.id}>{driver.name}</option>
                                                ))}
                                            </select>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button onClick={() => setSelectedOrder(order)} className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 hover:text-navy-900 transition-colors">
                                                    <Eye className="w-4 h-4" />
                                                </button>
                                                <button onClick={() => handleDeleteOrder(order.id)} className="p-2 hover:bg-red-50 rounded-lg text-gray-500 hover:text-red-500 transition-colors">
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>

                {/* Pagination placeholder */}
                <div className="p-4 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500">
                    <span>Showing {filteredOrders.length} orders</span>
                    <div className="flex gap-2">
                        <Button variant="outline" size="sm" disabled>Previous</Button>
                        <Button variant="outline" size="sm">Next</Button>
                    </div>
                </div>
            </div>

            {/* Order Detail Modal */}
            <OrderModal
                isOpen={!!selectedOrder}
                onClose={() => setSelectedOrder(null)}
                order={selectedOrder}
                drivers={drivers}
                onAssignDriver={(orderId, driverId) => {
                    handleDriverAssignment(orderId, driverId);
                    if (selectedOrder && selectedOrder.id === orderId) {
                        setSelectedOrder({ ...selectedOrder, driver_id: parseInt(driverId) || null });
                    }
                }}
            />
        </div>
    );
}
