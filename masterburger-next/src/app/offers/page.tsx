"use client";

import { useState, useEffect } from "react";
import { api } from "@/lib/api";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { ArrowRight, Check, Star, Sparkles, Clock, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function OffersPage() {
    const [offers, setOffers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadOffers = async () => {
            try {
                const data = await api.getOffers();
                // Map database items from string to array if necessary, and handle snake_case
                const mappedOffers = data.map((offer: any) => ({
                    ...offer,
                    originalPrice: offer.original_price,
                    image: offer.image_url,
                    items: typeof offer.items === 'string' ? JSON.parse(offer.items) : offer.items
                }));
                setOffers(mappedOffers);
            } catch (err) {
                console.error("Failed to load offers:", err);
            } finally {
                setLoading(false);
            }
        };
        loadOffers();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen bg-cream-50 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-navy-900"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-cream-50 font-sans text-navy-900 overflow-x-hidden">
            <Navbar />

            <main className="pt-32 pb-24">
                {/* Hero Section */}
                <div className="px-6 mb-24">
                    <div className="max-w-7xl mx-auto text-center relative">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="font-serif text-6xl md:text-8xl text-navy-900 mb-6 leading-[0.9] mt-12"
                        >
                            Exclusive <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-600">Offers</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-gray-500 text-lg max-w-2xl mx-auto"
                        >
                            Curated combinations of our best-selling items at unbeatable prices. Grab them while they last!
                        </motion.p>
                    </div>
                </div>

                {/* Creative Offers Layout */}
                <div className="max-w-7xl mx-auto px-6 space-y-32">
                    {offers.map((offer, index) => (
                        <motion.div
                            key={offer.id}
                            initial={{ opacity: 0, y: 100 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12 lg:gap-24`}
                        >
                            {/* Image Side */}
                            <div className="w-full lg:w-1/2 relative group">
                                <div className={`absolute inset-0 bg-gradient-to-br ${offer.color} rounded-[3rem] opacity-10 transform rotate-3 group-hover:rotate-6 transition-transform duration-500`} />
                                <div className="relative rounded-[3rem] overflow-hidden aspect-[4/3] shadow-2xl">
                                    <img
                                        src={offer.image}
                                        alt={offer.title}
                                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60" />

                                    <div className="absolute bottom-8 left-8 text-white">
                                        <div className="flex items-center gap-2 mb-2">
                                            <Clock className="w-4 h-4" />
                                            <span className="text-xs font-bold tracking-widest uppercase">Limited Time</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Flame className="w-4 h-4 text-orange-400" />
                                            <span className="text-xs font-bold tracking-widest uppercase">Hot Deal</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Floating Price Tag */}
                                <motion.div
                                    whileHover={{ scale: 1.1, rotate: -5 }}
                                    className={`absolute -top-6 ${index % 2 === 0 ? '-right-6' : '-left-6'} w-32 h-32 rounded-full bg-white shadow-xl flex flex-col items-center justify-center border-4 border-white z-20`}
                                >
                                    <span className="text-sm line-through text-gray-400 font-bold">{offer.originalPrice}DH</span>
                                    <span className={`text-3xl font-bold ${offer.accent}`}>{offer.price}DH</span>
                                </motion.div>
                            </div>

                            {/* Content Side */}
                            <div className="w-full lg:w-1/2">
                                <span className={`text-xs font-bold tracking-widest uppercase ${offer.accent} mb-4 block`}>
                                    {offer.subtitle}
                                </span>
                                <h2 className="font-serif text-5xl md:text-6xl text-navy-900 mb-8 leading-tight">
                                    {offer.title}
                                </h2>

                                <div className="space-y-6 mb-10">
                                    {offer.items.map((item: string, i: number) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, x: -20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.3 + (i * 0.1) }}
                                            className="flex items-center gap-4 group/item"
                                        >
                                            <div className={`w-10 h-10 rounded-full ${offer.bg} flex items-center justify-center ${offer.accent} group-hover/item:scale-110 transition-transform`}>
                                                <Check className="w-5 h-5" />
                                            </div>
                                            <span className="text-lg text-gray-600 font-medium">{item}</span>
                                        </motion.div>
                                    ))}
                                </div>

                                <Button
                                    className={`h-16 px-10 rounded-full text-white text-lg font-bold tracking-widest shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 bg-gradient-to-r ${offer.color}`}
                                >
                                    ORDER THIS DEAL <ArrowRight className="w-5 h-5 ml-2" />
                                </Button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </main>

            <Footer />
        </div>
    );
}
