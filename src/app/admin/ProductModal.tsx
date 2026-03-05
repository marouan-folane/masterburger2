"use client";

import React, { useState, useEffect } from "react";
import { X, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MenuItem } from "@/data/menuData";
import { api } from "@/lib/api";

interface ProductModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
    product?: MenuItem | null;
    categories: { name: string; display_name: string }[];
}

export function ProductModal({ isOpen, onClose, onSuccess, product, categories }: ProductModalProps) {
    const [formData, setFormData] = useState<Partial<MenuItem>>({
        id: "",
        title: "",
        price: 0,
        description: "",
        category: "BURGER",
        image: "",
        isNew: false,
        isPopular: false,
    });
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (product) {
            setFormData(product);
        } else {
            setFormData({
                id: "b" + Math.floor(Math.random() * 1000),
                title: "",
                price: 0,
                description: "",
                category: "BURGER",
                image: "",
                isNew: false,
                isPopular: false,
            });
        }
    }, [product, isOpen]);

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        try {
            if (product) {
                await api.updateProduct(product.id, formData);
            } else {
                await api.createProduct(formData as MenuItem);
            }
            onSuccess();
            onClose();
        } catch (err) {
            alert("Failed to save product");
        } finally {
            setSaving(false);
        }
    };

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setSaving(true);
        try {
            const uploadData = new FormData();
            uploadData.append("file", file);

            const res = await fetch("/api/upload", {
                method: "POST",
                body: uploadData
            });

            const data = await res.json();
            if (data.success) {
                setFormData(prev => ({ ...prev, image: data.url }));
            } else {
                alert(data.error || "Failed to upload image");
            }
        } catch (error) {
            console.error(error);
            alert("Error uploading image");
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
                <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                    <h2 className="text-xl font-bold text-navy-900">
                        {product ? "Edit Product" : "Add New Product"}
                    </h2>
                    <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
                        <X className="w-5 h-5 text-gray-500" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">ID</label>
                        <input
                            type="text"
                            required
                            disabled={!!product}
                            value={formData.id}
                            onChange={(e) => setFormData({ ...formData, id: e.target.value })}
                            className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-navy-900/20 focus:border-navy-900 transition-all outline-none disabled:bg-gray-50 text-sm"
                            placeholder="e.g., b10"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                        <input
                            type="text"
                            required
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-navy-900/20 focus:border-navy-900 transition-all outline-none text-sm"
                            placeholder="Product Name"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Price (DH)</label>
                            <input
                                type="number"
                                required
                                value={formData.price}
                                onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                                className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-navy-900/20 focus:border-navy-900 transition-all outline-none text-sm"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                            <select
                                value={formData.category}
                                onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                                className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-navy-900/20 focus:border-navy-900 transition-all outline-none text-sm bg-white"
                            >
                                {categories.map(cat => (
                                    <option key={cat.name} value={cat.name}>{cat.display_name}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Image URL or Local Path</label>
                        <div className="flex gap-2 items-center">
                            <input
                                type="text"
                                value={formData.image}
                                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                                className="flex-1 px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-navy-900/20 focus:border-navy-900 transition-all outline-none text-sm"
                                placeholder="Enter URL or upload file"
                            />
                            <label className="cursor-pointer bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm transition-colors border border-gray-200 whitespace-nowrap">
                                {saving ? "Uploading..." : "Upload File"}
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleFileUpload}
                                    className="hidden"
                                    disabled={saving}
                                />
                            </label>
                        </div>
                        {formData.image && (
                            <div className="mt-4 flex items-center justify-center bg-gray-50 border border-gray-100 rounded-lg p-2 max-w-[150px]">
                                <img src={formData.image} alt="Preview" className="max-w-full h-auto rounded-md object-contain max-h-24" />
                            </div>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                        <textarea
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-navy-900/20 focus:border-navy-900 transition-all outline-none text-sm min-h-[80px]"
                            placeholder="Ingredients, details..."
                        />
                    </div>

                    <div className="flex gap-6 pt-2">
                        <label className="flex items-center gap-2 cursor-pointer group">
                            <input
                                type="checkbox"
                                checked={formData.isNew}
                                onChange={(e) => setFormData({ ...formData, isNew: e.target.checked })}
                                className="w-4 h-4 text-navy-900 border-gray-300 rounded focus:ring-navy-900"
                            />
                            <span className="text-sm text-gray-700 group-hover:text-navy-900 transition-colors">Mark as New</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer group">
                            <input
                                type="checkbox"
                                checked={formData.isPopular}
                                onChange={(e) => setFormData({ ...formData, isPopular: e.target.checked })}
                                className="w-4 h-4 text-navy-900 border-gray-300 rounded focus:ring-navy-900"
                            />
                            <span className="text-sm text-gray-700 group-hover:text-navy-900 transition-colors">Popular Dish</span>
                        </label>
                    </div>
                </form>

                <div className="p-6 border-t border-gray-100 bg-gray-50/50 flex gap-3">
                    <Button variant="outline" onClick={onClose} className="flex-1">
                        Cancel
                    </Button>
                    <Button
                        onClick={handleSubmit}
                        disabled={saving}
                        className="flex-1 bg-navy-900 text-white hover:bg-navy-800"
                    >
                        {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : (product ? "Save Changes" : "Create Product")}
                    </Button>
                </div>
            </div>
        </div>
    );
}
