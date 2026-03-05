"use client";

import React from "react";
import { X } from "lucide-react";

interface OrderModalProps {
    isOpen: boolean;
    onClose: () => void;
    order: any | null;
    drivers: any[];
    onAssignDriver: (orderId: number, driverId: string) => void;
}

export function OrderModal({ isOpen, onClose, order, drivers, onAssignDriver }: OrderModalProps) {
    if (!isOpen || !order) return null;

    let items = [];
    try {
        if (typeof order.items === "string") {
            items = JSON.parse(order.items);
        } else {
            items = order.items || [];
        }
    } catch (e) {
        console.error("Failed to parse order items:", e);
    }

    const assignedDriver = drivers.find(d => d.id === order.driver_id);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200 flex flex-col max-h-[90vh]">
                <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50 shrink-0">
                    <div>
                        <h2 className="text-xl font-bold text-navy-900">
                            Order {order.order_number}
                        </h2>
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mt-2 ${order.order_type === 'Livraison' ? 'bg-orange-100 text-orange-600' : 'bg-navy-100 text-navy-900'}`}>
                            {order.order_type || 'Emporter'}
                        </span>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
                        <X className="w-5 h-5 text-gray-500" />
                    </button>
                </div>

                <div className="p-6 overflow-y-auto flex-1 space-y-6">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="p-4 bg-gray-50 rounded-xl">
                            <p className="text-gray-500 mb-1">Customer</p>
                            <p className="font-bold text-navy-900">{order.customer_name}</p>
                            <p className="text-gray-600 mt-1">{order.phone || "No phone"}</p>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-xl">
                            <p className="text-gray-500 mb-1">Delivery / Address</p>
                            <p className="font-medium text-navy-900 line-clamp-2">{order.address || "N/A"}</p>
                            {order.order_type === 'Livraison' && (
                                <div className="text-sm mt-2 text-navy-900 flex items-center gap-2">
                                    <span className="text-gray-500">Driver: </span>
                                    <select
                                        value={order.driver_id || ""}
                                        onChange={(e) => onAssignDriver(order.id, e.target.value)}
                                        className="text-xs bg-white border border-gray-200 rounded-lg focus:ring-navy-900 focus:border-navy-900 cursor-pointer p-1"
                                    >
                                        <option value="">Unassigned</option>
                                        {drivers.map(driver => (
                                            <option key={driver.id} value={driver.id}>{driver.name}</option>
                                        ))}
                                    </select>
                                </div>
                            )}
                        </div>
                    </div>

                    <div>
                        <h3 className="font-bold text-navy-900 mb-3 border-b pb-2">Order Items</h3>
                        <div className="space-y-3">
                            {items.map((item: any, idx: number) => (
                                <div key={idx} className="flex justify-between items-start pt-2 border-b border-gray-50 pb-2">
                                    <div className="flex gap-3">
                                        <div className="bg-gray-100 rounded text-xs px-2 py-1 h-fit text-gray-500 font-bold">{item.quantity || 1}x</div>
                                        <div>
                                            <p className="font-bold text-navy-900">{item.title}</p>
                                            {item.description && <p className="text-xs text-gray-500 mt-1 max-w-sm">{item.description}</p>}
                                        </div>
                                    </div>
                                    <p className="font-bold">{item.price} DH</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="p-6 border-t border-gray-100 bg-gray-50/50 flex justify-between items-center shrink-0">
                    <div>
                        <p className="text-gray-500 text-sm">Total Amount</p>
                        <p className="text-2xl font-bold text-navy-900">{order.total_amount} DH</p>
                    </div>
                    <div>
                        <span className={`inline-flex items-center px-4 py-2 rounded-xl text-sm font-bold ${order.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                            order.status === 'Preparing' ? 'bg-blue-100 text-blue-800' :
                                order.status === 'Shipping' ? 'bg-orange-100 text-orange-800' :
                                    'bg-red-100 text-red-800'
                            }`}>
                            {order.status}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}
