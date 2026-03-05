"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { api } from "@/lib/api";
import { Store, Home, CheckCircle2, ShoppingBag, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CheckoutPage() {
    const router = useRouter();
    const { items, cartTotal, clearCart } = useCart();

    const [step, setStep] = useState<"type" | "info" | "success">("type");
    const [orderType, setOrderType] = useState<"Emporter" | "Livraison" | null>(null);
    const [customerName, setCustomerName] = useState("");
    const [phone, setPhone] = useState("");
    const [isPlacingOrder, setIsPlacingOrder] = useState(false);
    const [error, setError] = useState("");
    const [lastOrderDetails, setLastOrderDetails] = useState<any>(null);

    const handleCheckoutSubmit = async () => {
        if (!customerName || !phone) {
            setError("Merci de renseigner votre nom et votre numéro de téléphone.");
            return;
        }

        setError("");
        setIsPlacingOrder(true);
        try {
            const orderData = {
                customer_name: customerName,
                phone,
                order_type: orderType,
                total_amount: cartTotal,
                payment_method: "Cash",
                items: items.map((item) => ({
                    id: item.id,
                    quantity: item.quantity,
                    price: item.price,
                })),
            };

            const result = await api.createOrder(orderData);
            setLastOrderDetails(result);
            setStep("success");
            clearCart();
        } catch (err) {
            console.error(err);
            setError("Oups ! Une erreur est survenue lors de l'enregistrement de votre commande.");
        } finally {
            setIsPlacingOrder(false);
        }
    };

    if (items.length === 0 && step !== "success") {
        return (
            <div className="min-h-[80vh] flex flex-col items-center justify-center space-y-6 pt-24 px-4 bg-gray-50/50">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center text-gray-400">
                    <ShoppingBag className="w-12 h-12" />
                </div>
                <h1 className="font-serif text-3xl text-navy-900">Votre panier est vide</h1>
                <p className="text-gray-500">Ajoutez des articles pour passer une commande.</p>
                <Button
                    onClick={() => router.push("/menu")}
                    className="bg-navy-900 text-white rounded-full px-8 py-6 uppercase tracking-widest text-xs font-bold shadow-lg shadow-navy-900/20 hover:scale-105 active:scale-95 transition-all"
                >
                    Voir le Menu
                </Button>
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-32 pb-16 bg-gray-50/50">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {step !== "success" && (
                    <div className="flex items-center gap-4 mb-10">
                        <button
                            onClick={() => (step === "info" ? setStep("type") : router.back())}
                            className="p-3 bg-white hover:bg-gray-50 rounded-full shadow-sm transition-colors border border-gray-100"
                        >
                            <ArrowLeft className="w-6 h-6 text-navy-900" />
                        </button>
                        <h1 className="font-serif justify-center text-4xl text-navy-900">
                            Finaliser la commande
                        </h1>
                    </div>
                )}

                {step === "success" && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-8"
                    >
                        <div className="w-40 h-40 bg-green-50 rounded-full flex items-center justify-center text-green-500 mx-auto shadow-inner mb-6">
                            <CheckCircle2 className="w-20 h-20" />
                        </div>
                        <h1 className="font-serif text-5xl text-navy-900">C'est en cuisine !</h1>
                        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm inline-block">
                            <p className="text-gray-500 text-lg">Commande n°</p>
                            <p className="font-bold text-navy-900 text-3xl">{lastOrderDetails?.orderNumber}</p>
                        </div>
                        <p className="text-gray-500 max-w-xl mx-auto text-lg leading-relaxed">
                            Nous préparons votre commande avec amour. Vous recevrez un appel pour confirmer les
                            détails de la {orderType === "Livraison" ? "livraison" : "récupération"}.
                        </p>
                        <Button
                            onClick={() => router.push("/")}
                            className="bg-navy-900 text-white rounded-full px-14 py-8 uppercase tracking-widest text-base font-bold shadow-lg mt-10"
                        >
                            Retour à l'accueil
                        </Button>
                    </motion.div>
                )}

                {step !== "success" && (
                    <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                        <div className="lg:col-span-7 space-y-8">
                            {step === "type" && (
                                <motion.div
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="bg-white p-10 rounded-3xl border border-gray-100 shadow-sm space-y-8"
                                >
                                    <h2 className="text-2xl font-bold text-navy-900 pb-6 border-b border-gray-100">
                                        Mode de commande
                                    </h2>
                                    <div className="grid sm:grid-cols-2 gap-6">
                                        <button
                                            onClick={() => {
                                                setOrderType("Emporter");
                                                setStep("info");
                                            }}
                                            className="p-8 rounded-3xl border-2 border-gray-100 hover:border-navy-900 bg-white transition-all flex flex-col items-center gap-6 group text-center"
                                        >
                                            <div className="w-24 h-24 bg-cream-100 rounded-2xl flex items-center justify-center text-navy-900 group-hover:scale-110 transition-transform">
                                                <Store className="w-12 h-12" />
                                            </div>
                                            <div>
                                                <div className="font-bold text-2xl text-navy-900 mb-2">À Emporter</div>
                                                <p className="text-base text-gray-500">Récupérer à Amerchich</p>
                                            </div>
                                        </button>

                                        <button
                                            onClick={() => {
                                                setOrderType("Livraison");
                                                setStep("info");
                                            }}
                                            className="p-8 rounded-3xl border-2 border-gray-100 hover:border-orange-500 bg-white transition-all flex flex-col items-center gap-6 group text-center"
                                        >
                                            <div className="w-24 h-24 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-600 group-hover:scale-110 transition-transform">
                                                <Home className="w-12 h-12" />
                                            </div>
                                            <div>
                                                <div className="font-bold text-2xl text-navy-900 mb-2">Livraison</div>
                                                <p className="text-base text-gray-500">Livraison rapide à domicile</p>
                                            </div>
                                        </button>
                                    </div>
                                </motion.div>
                            )}

                            {step === "info" && (
                                <motion.div
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="bg-white p-10 rounded-3xl border border-gray-100 shadow-sm space-y-8"
                                >
                                    <div className="flex items-center justify-between pb-6 border-b border-gray-100">
                                        <h2 className="text-2xl font-bold text-navy-900">Vos informations</h2>
                                        <div className="text-base px-5 py-2 rounded-full bg-navy-50 text-navy-900 font-medium">
                                            {orderType}
                                        </div>
                                    </div>

                                    <div className="space-y-6">
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold tracking-widest text-gray-400 uppercase">
                                                Nom Complet
                                            </label>
                                            <input
                                                type="text"
                                                value={customerName}
                                                onChange={(e) => setCustomerName(e.target.value)}
                                                placeholder="Ex: John Doe"
                                                className="w-full bg-gray-50/50 border border-gray-200 rounded-2xl px-6 py-4 outline-none focus:border-navy-900 focus:ring-2 focus:ring-navy-900/10 focus:bg-white transition-all text-navy-900 font-medium text-base shadow-sm"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold tracking-widest text-gray-400 uppercase">
                                                Numéro de Téléphone
                                            </label>
                                            <input
                                                type="tel"
                                                value={phone}
                                                onChange={(e) => setPhone(e.target.value)}
                                                placeholder="Ex: 06 00 00 00 00"
                                                className="w-full bg-gray-50/50 border border-gray-200 rounded-2xl px-6 py-4 outline-none focus:border-navy-900 focus:ring-2 focus:ring-navy-900/10 focus:bg-white transition-all text-navy-900 font-medium text-base shadow-sm"
                                            />
                                        </div>
                                    </div>

                                    {error && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: "auto" }}
                                            className="text-red-500 text-base font-bold p-5 bg-red-50 rounded-2xl border border-red-100"
                                        >
                                            {error}
                                        </motion.div>
                                    )}

                                    <Button
                                        disabled={isPlacingOrder}
                                        onClick={handleCheckoutSubmit}
                                        className="w-full bg-navy-900 text-white rounded-full py-9 text-base tracking-widest font-bold hover:bg-navy-800 shadow-2xl shadow-navy-900/20 active:scale-95 transition-all mt-4"
                                    >
                                        {isPlacingOrder ? (
                                            "COMMANDE EN COURS..."
                                        ) : (
                                            <span className="flex items-center gap-2">
                                                CONFIRMER LA COMMANDE <ArrowRight className="w-6 h-6 ml-2" />
                                            </span>
                                        )}
                                    </Button>
                                </motion.div>
                            )}
                        </div>

                        <div className="lg:col-span-5">
                            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm sticky top-32">
                                <h3 className="font-bold text-2xl text-navy-900 mb-8 flex items-center gap-3">
                                    <ShoppingBag className="w-6 h-6" /> Récapitulatif
                                </h3>

                                <div className="space-y-6 max-h-[50vh] overflow-y-auto pr-4 custom-scrollbar">
                                    {items.map((item) => (
                                        <div key={item.id} className="flex gap-4 items-start pb-4 border-b border-gray-50 last:border-0 last:pb-0">
                                            <div className="w-20 h-20 rounded-[1.2rem] overflow-hidden bg-gray-100 shrink-0">
                                                <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                                            </div>
                                            <div className="flex-1">
                                                <h4 className="font-bold text-navy-900 text-base line-clamp-1">{item.title}</h4>
                                                <div className="text-sm text-gray-500 mt-1.5 border border-gray-200 inline-block px-2 py-0.5 rounded-md">
                                                    Qté: {item.quantity} x {item.price}
                                                </div>
                                                <div className="font-bold text-navy-900 text-base mt-2">
                                                    {Number(item.price) * item.quantity} DH
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-8 pt-6 border-t border-gray-100 space-y-5">
                                    <div className="flex justify-between items-center text-base text-gray-500">
                                        <span>Sous-total</span>
                                        <span className="font-medium text-navy-900">{cartTotal} DH</span>
                                    </div>
                                    <div className="flex justify-between items-center text-base text-gray-500">
                                        <span>Frais de livraison</span>
                                        <span className="font-medium text-navy-900">{orderType === "Livraison" ? "Calculés plus tard" : "Gratuit"}</span>
                                    </div>
                                    <div className="flex justify-between items-center text-2xl font-bold text-navy-900 pt-6 border-t border-gray-100">
                                        <span>Total</span>
                                        <span>{cartTotal} DH</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
