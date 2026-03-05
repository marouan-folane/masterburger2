"use client";

import { useState, useEffect } from "react";
import { User, Phone, Trash2, Edit, Plus, Loader2 } from "lucide-react";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";

export default function AdminDriversPage() {
    const [drivers, setDrivers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingDriver, setEditingDriver] = useState<any>(null);

    useEffect(() => {
        loadDrivers();
    }, []);

    const loadDrivers = async () => {
        try {
            setLoading(true);
            const data = await api.getDrivers();
            setDrivers(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: number) => {
        if (confirm('Are you sure you want to delete this driver?')) {
            try {
                await api.deleteDriver(id);
                loadDrivers();
            } catch (err) {
                console.error(err);
            }
        }
    };

    const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const driverData = {
            name: formData.get('name') as string,
            phone: formData.get('phone') as string,
            status: formData.get('status') as string,
        };

        try {
            if (editingDriver) {
                await api.updateDriver(editingDriver.id, driverData);
            } else {
                await api.createDriver(driverData);
            }
            setIsModalOpen(false);
            setEditingDriver(null);
            loadDrivers();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-serif text-navy-900 mb-2">Delivery Drivers</h1>
                    <p className="text-gray-500">Manage your delivery fleet</p>
                </div>
                <Button
                    onClick={() => {
                        setEditingDriver(null);
                        setIsModalOpen(true);
                    }}
                    className="bg-navy-900 hover:bg-navy-800 text-white rounded-xl px-6 py-6"
                >
                    <Plus className="w-5 h-5 mr-2" /> ADD DRIVER
                </Button>
            </div>

            {loading ? (
                <div className="flex justify-center py-20">
                    <Loader2 className="w-10 h-10 text-navy-900 animate-spin" />
                </div>
            ) : (
                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-gray-50/50 border-b border-gray-100">
                                <th className="px-6 py-4 text-xs font-bold tracking-widest text-gray-400 uppercase">Driver Name</th>
                                <th className="px-6 py-4 text-xs font-bold tracking-widest text-gray-400 uppercase">Phone</th>
                                <th className="px-6 py-4 text-xs font-bold tracking-widest text-gray-400 uppercase">Status</th>
                                <th className="px-6 py-4 text-xs font-bold tracking-widest text-gray-400 uppercase text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {drivers.map((driver) => (
                                <tr key={driver.id} className="hover:bg-gray-50/50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-navy-50 flex items-center justify-center text-navy-900">
                                                <User className="w-5 h-5" />
                                            </div>
                                            <span className="font-bold text-navy-900">{driver.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2 text-gray-500">
                                            <Phone className="w-4 h-4" />
                                            {driver.phone}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${driver.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                            }`}>
                                            {driver.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex justify-end gap-2">
                                            <button
                                                onClick={() => {
                                                    setEditingDriver(driver);
                                                    setIsModalOpen(true);
                                                }}
                                                className="p-2 hover:bg-navy-50 rounded-lg text-navy-900 transition-colors"
                                            >
                                                <Edit className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(driver.id)}
                                                className="p-2 hover:bg-red-50 rounded-lg text-red-500 transition-colors"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-navy-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-6">
                    <div className="bg-white rounded-[2.5rem] w-full max-w-md shadow-2xl overflow-hidden">
                        <div className="p-8 border-b border-gray-100 bg-cream-50">
                            <h2 className="font-serif text-2xl text-navy-900">
                                {editingDriver ? 'Edit Driver' : 'Add New Driver'}
                            </h2>
                        </div>
                        <form onSubmit={handleSave} className="p-8 space-y-6">
                            <div className="space-y-4">
                                <div>
                                    <label className="text-xs font-bold tracking-widest text-gray-400 uppercase block mb-2">Full Name</label>
                                    <input
                                        name="name"
                                        defaultValue={editingDriver?.name}
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-navy-900 focus:ring-0 text-sm font-medium"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-bold tracking-widest text-gray-400 uppercase block mb-2">Phone Number</label>
                                    <input
                                        name="phone"
                                        defaultValue={editingDriver?.phone}
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-navy-900 focus:ring-0 text-sm font-medium"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-bold tracking-widest text-gray-400 uppercase block mb-2">Status</label>
                                    <select
                                        name="status"
                                        defaultValue={editingDriver?.status || 'Active'}
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-navy-900 focus:ring-0 text-sm font-medium"
                                    >
                                        <option value="Active">Active</option>
                                        <option value="Inactive">Inactive</option>
                                    </select>
                                </div>
                            </div>
                            <div className="flex gap-4 pt-4">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => setIsModalOpen(false)}
                                    className="flex-1 rounded-xl py-6 border-gray-200 text-gray-500 hover:bg-gray-50"
                                >
                                    CANCEL
                                </Button>
                                <Button
                                    type="submit"
                                    className="flex-1 bg-navy-900 hover:bg-navy-800 text-white rounded-xl py-6 shadow-lg shadow-navy-900/20"
                                >
                                    SAVE DRIVER
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
