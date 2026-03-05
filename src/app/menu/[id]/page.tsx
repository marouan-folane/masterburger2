"use client";

import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Star, Clock, Flame, Share2, Heart, Search, Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { menuData } from "@/data/menuData";
import { useState } from "react";
import { OrderWizard } from "@/components/Menu/OrderWizard";
import { SaladBuilder } from "@/components/Menu/SaladBuilder";
import { motion, useScroll, useTransform, useSpring, useMotionValue, useMotionTemplate } from "framer-motion";

export default function ProductDetailsPage() {
    const params = useParams();
    const id = params.id as string;
    const router = useRouter();
    const item = menuData.find((i) => i.id === id);
    const [isWizardOpen, setIsWizardOpen] = useState(false);
    const [isSaladBuilderOpen, setIsSaladBuilderOpen] = useState(false);
    const [quantity, setQuantity] = useState(1);

    // Parallax Effect
    const { scrollY } = useScroll();
    const yParallax = useTransform(scrollY, [0, 500], [0, 100]);

    // Zoom Effect
    const [isHovering, setIsHovering] = useState(false);
    const mouseX = useMotionValue(0.5);
    const mouseY = useMotionValue(0.5);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - left) / width;
        const y = (e.clientY - top) / height;
        mouseX.set(x);
        mouseY.set(y);
    };

    const xSpring = useSpring(mouseX, { stiffness: 300, damping: 30 });
    const ySpring = useSpring(mouseY, { stiffness: 300, damping: 30 });

    const transformOrigin = useMotionTemplate`${useTransform(xSpring, v => v * 100)}% ${useTransform(ySpring, v => v * 100)}%`;

    if (!item) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-cream-50">
                <div className="text-center">
                    <h2 className="font-serif text-3xl text-navy-900 mb-4">Item Not Found</h2>
                    <Button onClick={() => router.push('/menu')} variant="outline">Back to Menu</Button>
                </div>
            </div>
        );
    }

    const handleOrder = () => {
        if (item.category === 'SALADE') {
            setIsSaladBuilderOpen(true);
        } else {
            setIsWizardOpen(true);
        }
    };

    const incrementQuantity = () => setQuantity(q => q + 1);
    const decrementQuantity = () => setQuantity(q => Math.max(1, q - 1));

    return (
        <div className="min-h-screen bg-cream-50 font-sans text-navy-900 overflow-x-hidden">
            <Navbar />

            <main className="pt-32 pb-24 px-6 relative">
                {/* Background Decorative Elements */}
                <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-white/50 to-transparent pointer-events-none" />

                <div className="max-w-7xl mx-auto relative z-10">
                    <motion.button
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        onClick={() => router.push('/menu')}
                        className="flex items-center text-xs font-bold tracking-widest text-gray-400 hover:text-navy-900 mb-8 transition-colors group"
                    >
                        <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" /> BACK TO MENU
                    </motion.button>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">
                        {/* Image Section with Parallax & Zoom */}
                        <motion.div
                            style={{ y: yParallax }}
                            className="relative aspect-square rounded-[2.5rem] overflow-hidden shadow-2xl group cursor-none"
                            onMouseMove={handleMouseMove}
                            onMouseEnter={() => setIsHovering(true)}
                            onMouseLeave={() => setIsHovering(false)}
                        >
                            <motion.img
                                src={item.image}
                                alt={item.title}
                                className="object-cover w-full h-full will-change-transform"
                                style={{
                                    scale: isHovering ? 1.5 : 1,
                                    transformOrigin: transformOrigin
                                }}
                                transition={{ type: "tween", ease: "easeOut", duration: 0.2 }}
                            />

                            {/* Zoom Hint Overlay */}
                            <motion.div
                                className="absolute inset-0 flex items-center justify-center pointer-events-none bg-black/10"
                                animate={{ opacity: isHovering ? 0 : 1 }}
                            >
                                <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-2 text-white text-xs font-bold tracking-widest border border-white/30">
                                    <Search className="w-4 h-4" /> HOVER TO ZOOM
                                </div>
                            </motion.div>

                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-60 pointer-events-none" />

                            {item.isPopular && (
                                <div className="absolute top-8 left-8 bg-white/90 backdrop-blur-md text-navy-900 px-6 py-3 rounded-full text-xs font-bold tracking-widest shadow-lg z-10">
                                    POPULAR CHOICE
                                </div>
                            )}

                            <div className="absolute top-8 right-8 flex gap-3 z-10">
                                <button className="p-3 bg-white/20 backdrop-blur-md rounded-full hover:bg-white/40 transition-colors text-white">
                                    <Share2 className="w-5 h-5" />
                                </button>
                                <button className="p-3 bg-white/20 backdrop-blur-md rounded-full hover:bg-white/40 transition-colors text-white">
                                    <Heart className="w-5 h-5" />
                                </button>
                            </div>
                        </motion.div>

                        {/* Details Section with Scroll Animations */}
                        <div className="lg:sticky lg:top-32">
                            <motion.div
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.6, ease: "easeOut" }}
                            >
                                <div className="flex items-center space-x-3 mb-6">
                                    <span className="text-[10px] font-bold tracking-widest text-navy-900 uppercase bg-white px-4 py-2 rounded-full border border-gray-100 shadow-sm">
                                        {item.category}
                                    </span>
                                    {item.isNew && (
                                        <span className="text-[10px] font-bold tracking-widest text-green-700 uppercase bg-green-100 px-4 py-2 rounded-full">
                                            NEW ARRIVAL
                                        </span>
                                    )}
                                </div>

                                <h1 className="font-serif text-6xl md:text-7xl text-navy-900 mb-8 leading-[0.9] tracking-tight">
                                    {item.title}
                                </h1>

                                <motion.div
                                    className="flex flex-wrap items-center gap-6 mb-10 text-sm text-gray-500 border-y border-gray-200 py-6"
                                    initial={{ opacity: 0, scaleX: 0 }}
                                    whileInView={{ opacity: 1, scaleX: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.2, duration: 0.6 }}
                                >
                                    <div className="flex items-center">
                                        <Clock className="w-5 h-5 mr-3 text-navy-900" />
                                        <span className="font-medium">15-20 min</span>
                                    </div>
                                    <div className="w-px h-4 bg-gray-300" />
                                    <div className="flex items-center">
                                        <Flame className="w-5 h-5 mr-3 text-orange-500" />
                                        <span className="font-medium">Freshly Grilled</span>
                                    </div>
                                    <div className="w-px h-4 bg-gray-300" />
                                    <div className="flex items-center">
                                        <Star className="w-5 h-5 mr-3 text-yellow-400 fill-current" />
                                        <span className="font-medium">4.8 (120+ reviews)</span>
                                    </div>
                                </motion.div>

                                <motion.p
                                    className="text-gray-600 text-lg leading-relaxed mb-12 max-w-lg"
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.4, duration: 0.6 }}
                                >
                                    {item.description || "A delicious classic prepared with fresh ingredients and our signature seasoning. Served hot and ready to satisfy your cravings."}
                                </motion.p>

                                <motion.div
                                    className="flex flex-col md:flex-row items-center justify-between p-2 bg-white rounded-[2rem] border border-gray-100 shadow-xl shadow-gray-200/50 gap-4 md:gap-0"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.5, duration: 0.5 }}
                                >
                                    <div className="flex items-center gap-6 pl-6">
                                        <div className="flex flex-col">
                                            <span className="text-xs font-bold text-gray-400 tracking-wider uppercase">Price</span>
                                            <span className="font-serif text-3xl font-bold text-navy-900">
                                                {item.price * quantity} <span className="text-lg">DH</span>
                                            </span>
                                        </div>

                                        {/* Quantity Selector */}
                                        <div className="flex items-center bg-gray-50 rounded-full p-1">
                                            <button
                                                onClick={decrementQuantity}
                                                className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-sm text-navy-900 hover:bg-gray-100 transition-colors"
                                            >
                                                <Minus className="w-4 h-4" />
                                            </button>
                                            <span className="w-12 text-center font-bold text-lg">{quantity}</span>
                                            <button
                                                onClick={incrementQuantity}
                                                className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-sm text-navy-900 hover:bg-gray-100 transition-colors"
                                            >
                                                <Plus className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>

                                    <Button
                                        onClick={handleOrder}
                                        className="w-full md:w-auto bg-navy-900 text-white rounded-full px-12 py-8 text-sm tracking-widest font-bold hover:bg-navy-800 transition-all hover:scale-105"
                                    >
                                        ORDER NOW
                                    </Button>
                                </motion.div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />

            <OrderWizard
                isOpen={isWizardOpen}
                onClose={() => setIsWizardOpen(false)}
                mainItem={item}
            />

            <SaladBuilder
                isOpen={isSaladBuilderOpen}
                onClose={() => setIsSaladBuilderOpen(false)}
            />
        </div>
    );
}
