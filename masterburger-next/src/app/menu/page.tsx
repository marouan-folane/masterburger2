"use client";

import { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MenuFilters } from "@/components/Menu/MenuFilters";
import { MenuItemCard } from "@/components/Menu/MenuItemCard";
import { SaladBuilder } from "@/components/Menu/SaladBuilder";
import { OrderWizard } from "@/components/Menu/OrderWizard";
import { MenuItem, Category } from "@/data/menuData";
import { api } from "@/lib/api";
import { Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

export default function MenuPage() {
    const [activeCategory, setActiveCategory] = useState<Category | 'ALL'>('ALL');
    const [isSaladBuilderOpen, setIsSaladBuilderOpen] = useState(false);
    const [isWizardOpen, setIsWizardOpen] = useState(false);
    const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
    const [products, setProducts] = useState<MenuItem[]>([]);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
        loadProducts();
    }, []);

    const loadProducts = async () => {
        try {
            setLoading(true);
            const data = await api.getProducts();
            setProducts(data);
        } catch (err) {
            console.error("Failed to load products:", err);
        } finally {
            setLoading(false);
        }
    };

    const filteredItems = activeCategory === 'ALL'
        ? products
        : products.filter(item => item.category === activeCategory);

    const handleOrder = (item: MenuItem) => {
        if (item.category === 'SALADE') {
            setIsSaladBuilderOpen(true);
        } else {
            setSelectedItem(item);
            setIsWizardOpen(true);
        }
    };

    const handleCardClick = (item: MenuItem) => {
        router.push(`/menu/${item.id}`);
    };

    return (
        <div className="min-h-screen bg-cream-50 font-sans text-navy-900">
            <Navbar />

            <main className="pt-32 pb-24 px-6">
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <div className="text-center mb-16">
                        <span className="text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase mb-4 block">
                            OUR KITCHEN
                        </span>
                        <h1 className="font-serif text-5xl md:text-7xl text-navy-900 mb-6">
                            Full Menu
                        </h1>
                        <p className="text-gray-500 max-w-lg mx-auto">
                            Fresh ingredients, bold flavors, and recipes mastered to perfection.
                        </p>
                    </div>

                    {/* Filters */}
                    <MenuFilters
                        activeCategory={activeCategory}
                        onCategoryChange={setActiveCategory}
                    />

                    {/* Grid */}
                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-20 text-center">
                            <Loader2 className="w-10 h-10 text-navy-900 animate-spin mb-4" />
                            <p className="text-gray-500 font-serif italic text-lg">Preparing our menu for you...</p>
                        </div>
                    ) : (
                        <>
                            <motion.div
                                layout
                                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
                            >
                                <AnimatePresence mode="popLayout">
                                    {filteredItems.map((item) => (
                                        <motion.div
                                            layout
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.9 }}
                                            transition={{ duration: 0.2 }}
                                            key={item.id}
                                            onClick={() => handleCardClick(item)}
                                            className="cursor-pointer"
                                        >
                                            <MenuItemCard
                                                item={item}
                                                onOrder={(i) => handleOrder(i)}
                                            />
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </motion.div>

                            {/* Empty State */}
                            {filteredItems.length === 0 && (
                                <div className="text-center py-20">
                                    <p className="text-gray-400 font-serif text-xl italic">
                                        No items found in this category.
                                    </p>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </main>

            <Footer />

            {/* Modals */}
            <SaladBuilder
                isOpen={isSaladBuilderOpen}
                onClose={() => setIsSaladBuilderOpen(false)}
            />

            <OrderWizard
                isOpen={isWizardOpen}
                onClose={() => setIsWizardOpen(false)}
                mainItem={selectedItem}
            />
        </div>
    );
}
