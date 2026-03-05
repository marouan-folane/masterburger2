"use client";

import { useState, useEffect } from "react";
import { Search, Plus, Edit, Trash2, MoreHorizontal, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { MenuItem } from "@/data/menuData";
import { ProductModal } from "@/app/admin/ProductModal";

export default function AdminProducts() {
    const [products, setProducts] = useState<MenuItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All Categories");
    const [categories, setCategories] = useState<{ name: string; display_name: string }[]>([]);

    // Modal State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<MenuItem | null>(null);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            setLoading(true);
            const [productsData, categoriesData] = await Promise.all([
                api.getProducts(),
                api.getCategories()
            ]);
            setProducts(productsData);
            setCategories(categoriesData);
        } catch (err) {
            console.error("Failed to load admin data:", err);
        } finally {
            setLoading(false);
        }
    };

    const onAddClick = () => {
        setEditingProduct(null);
        setIsModalOpen(true);
    };

    const onEditClick = (product: MenuItem) => {
        setEditingProduct(product);
        setIsModalOpen(true);
    };

    const handleDelete = async (id: string) => {
        if (window.confirm("Are you sure you want to delete this product?")) {
            try {
                await api.deleteProduct(id);
                setProducts(products.filter(p => p.id !== id));
            } catch (err) {
                alert("Failed to delete product");
            }
        }
    };

    const filteredProducts = products.filter(item => {
        const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (item.description?.toLowerCase().includes(searchTerm.toLowerCase()));
        const matchesCategory = selectedCategory === "All Categories" || item.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-navy-900">Products Management</h1>
                    <p className="text-gray-500">Manage your menu items and inventory.</p>
                </div>
                <Button
                    onClick={onAddClick}
                    className="bg-navy-900 text-white hover:bg-navy-800 gap-2"
                >
                    <Plus className="w-4 h-4" /> Add Product
                </Button>
            </div>

            {/* Search & Filter Bar */}
            <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-navy-900/20 focus:border-navy-900 transition-all"
                    />
                </div>
                <select
                    className="px-4 py-2 rounded-lg border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-navy-900/20"
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                >
                    <option>All Categories</option>
                    {categories.map(cat => (
                        <option key={cat.name} value={cat.name}>{cat.display_name}</option>
                    ))}
                </select>
            </div>

            {/* Products Grid */}
            {loading ? (
                <div className="flex flex-col items-center justify-center py-20">
                    <Loader2 className="w-10 h-10 text-navy-900 animate-spin mb-4" />
                    <p className="text-gray-500">Loading products...</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredProducts.map((item) => (
                        <div key={item.id} className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden group hover:shadow-md transition-shadow">
                            <div className="relative aspect-video overflow-hidden">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <div className="absolute top-2 right-2">
                                    <button className="p-2 bg-white/90 backdrop-blur-sm rounded-lg hover:bg-white text-gray-600 hover:text-navy-900 shadow-sm">
                                        <MoreHorizontal className="w-4 h-4" />
                                    </button>
                                </div>
                                {item.isPopular && (
                                    <span className="absolute top-2 left-2 px-2 py-1 bg-navy-900 text-white text-[10px] font-bold tracking-wider rounded">POPULAR</span>
                                )}
                            </div>

                            <div className="p-4">
                                <div className="flex justify-between items-start mb-2">
                                    <div>
                                        <span className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">{item.category}</span>
                                        <h3 className="font-bold text-navy-900 line-clamp-1">{item.title}</h3>
                                    </div>
                                    <span className="font-bold text-navy-900">{item.price} DH</span>
                                </div>

                                <p className="text-xs text-gray-500 line-clamp-2 mb-4 h-8">
                                    {item.description || "No description available."}
                                </p>

                                <div className="flex gap-2 pt-4 border-t border-gray-50">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => onEditClick(item)}
                                        className="flex-1 text-xs h-8 gap-2"
                                    >
                                        <Edit className="w-3 h-3" /> Edit
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => handleDelete(item.id)}
                                        className="w-8 h-8 p-0 text-red-500 hover:text-red-600 hover:bg-red-50 border-red-100"
                                    >
                                        <Trash2 className="w-3 h-3" />
                                    </Button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Product Modal */}
            <ProductModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSuccess={loadData}
                product={editingProduct}
                categories={categories}
            />
        </div>
    );
}
