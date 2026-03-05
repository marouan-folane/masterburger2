"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, ShoppingBag, Trash2, Home, Store, ArrowRight, CheckCircle2, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { useState } from "react";

export function CartDrawer() {
  const { items, isCartOpen, toggleCart, updateQuantity, removeItem, cartTotal, clearCart } = useCart();
  const router = useRouter();

  const [view, setView] = useState<'cart' | 'type' | 'info' | 'success'>('cart');
  const [orderType, setOrderType] = useState<'Emporter' | 'Livraison' | null>(null);
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [lastOrderDetails, setLastOrderDetails] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleCheckoutSubmit = async () => {
    if (!customerName || !phone) {
      setError("Merci de renseigner votre nom et votre numéro.");
      return;
    }

    setError(null);
    setIsPlacingOrder(true);
    try {
      const orderData = {
        customer_name: customerName,
        phone,
        order_type: orderType,
        total_amount: cartTotal,
        payment_method: 'Cash',
        items: items.map(item => ({
          id: item.id,
          quantity: item.quantity,
          price: item.price
        }))
      };

      const result = await api.createOrder(orderData);
      setLastOrderDetails(result);
      setView('success');
      clearCart();
    } catch (err) {
      console.error(err);
      setError("Oups ! Une erreur est survenue lors de la commande.");
    } finally {
      setIsPlacingOrder(false);
    }
  };

  const resetAndClose = () => {
    toggleCart();
    setTimeout(() => {
      setView('cart');
      setOrderType(null);
      setCustomerName("");
      setPhone("");
      setError(null);
    }, 300);
  };

  return (
    <>
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={resetAndClose}
              className="fixed inset-0 bg-navy-900/40 backdrop-blur-sm z-[60]"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 right-0 w-full max-w-md bg-white z-[70] shadow-2xl flex flex-col h-full"
            >
              {/* Header */}
              <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-cream-50 shrink-0">
                <div className="flex items-center gap-3">
                  {view === 'type' || view === 'info' ? (
                    <button onClick={() => setView(view === 'info' ? 'type' : 'cart')} className="p-1 hover:bg-white rounded-full">
                      <ArrowLeft className="w-5 h-5 text-navy-900" />
                    </button>
                  ) : (
                    <ShoppingBag className="w-5 h-5 text-navy-900" />
                  )}
                  <h2 className="font-serif text-2xl text-navy-900">
                    {view === 'cart' && "Votre Panier"}
                    {view === 'type' && "Mode de Commande"}
                    {view === 'info' && "Vos Coordonnées"}
                    {view === 'success' && "Commande Validée"}
                  </h2>
                </div>
                <button
                  onClick={resetAndClose}
                  className="p-2 hover:bg-white rounded-full transition-colors"
                >
                  <X className="w-5 h-5 text-gray-400" />
                </button>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto p-6 bg-gray-50/30">
                <AnimatePresence mode="wait">
                  {view === 'cart' && (
                    <motion.div
                      key="cart"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-6"
                    >
                      {items.length === 0 ? (
                        <div className="py-20 flex flex-col items-center justify-center text-center space-y-4">
                          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-gray-400">
                            <ShoppingBag className="w-8 h-8" />
                          </div>
                          <div>
                            <h3 className="font-serif text-xl text-navy-900 mb-2">Votre panier est vide</h3>
                            <p className="text-gray-500 text-sm">On dirait que vous n'avez encore rien ajouté.</p>
                          </div>
                          <Button
                            onClick={() => { toggleCart(); router.push('/menu'); }}
                            variant="outline"
                            className="rounded-full px-8"
                          >
                            Voir le Menu
                          </Button>
                        </div>
                      ) : (
                        items.map((item) => (
                          <div key={item.id} className="flex gap-4 bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                            <div className="w-20 h-20 rounded-xl overflow-hidden bg-gray-100 shrink-0">
                              <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                            </div>
                            <div className="flex-1">
                              <div className="flex justify-between items-start mb-1">
                                <h4 className="font-bold text-navy-900 text-sm">{item.title}</h4>
                                <span className="font-bold text-sm">{Number(item.price) * item.quantity} DH</span>
                              </div>

                              {(item.selectedOptions?.drink || item.selectedOptions?.dessert) && (
                                <div className="text-[10px] text-gray-500 mb-2 space-y-0.5">
                                  {item.selectedOptions.drink && <p>+ {item.selectedOptions.drink.title}</p>}
                                  {item.selectedOptions.dessert && <p>+ {item.selectedOptions.dessert.title}</p>}
                                </div>
                              )}

                              <div className="flex items-center justify-between mt-2">
                                <div className="flex items-center gap-3 bg-gray-50 rounded-lg p-1">
                                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-6 h-6 flex items-center justify-center bg-white rounded shadow-sm text-navy-900"><Minus className="w-3 h-3" /></button>
                                  <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-6 h-6 flex items-center justify-center bg-white rounded shadow-sm text-navy-900"><Plus className="w-3 h-3" /></button>
                                </div>
                                <button onClick={() => removeItem(item.id)} className="text-gray-400 hover:text-red-500"><Trash2 className="w-4 h-4" /></button>
                              </div>
                            </div>
                          </div>
                        ))
                      )}
                    </motion.div>
                  )}

                  {view === 'type' && (
                    <motion.div
                      key="type"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <div className="text-center py-4">
                        <p className="text-gray-500 text-sm">Comment souhaitez-vous récupérer votre commande ?</p>
                      </div>
                      <div className="grid grid-cols-1 gap-4">
                        <button
                          onClick={() => { setOrderType('Emporter'); setView('info'); }}
                          className="p-6 rounded-3xl border-2 border-gray-100 hover:border-navy-900 bg-white transition-all flex items-center gap-6 group text-left"
                        >
                          <div className="w-16 h-16 bg-cream-100 rounded-2xl flex items-center justify-center text-navy-900 group-hover:scale-110 transition-transform">
                            <Store className="w-8 h-8" />
                          </div>
                          <div>
                            <div className="font-bold text-lg text-navy-900">Emporter</div>
                            <p className="text-xs text-gray-500">Récupérer à Amerchich</p>
                          </div>
                          <ArrowRight className="w-5 h-5 ml-auto text-gray-300 group-hover:text-navy-900 transition-colors" />
                        </button>

                        <button
                          onClick={() => { setOrderType('Livraison'); setView('info'); }}
                          className="p-6 rounded-3xl border-2 border-gray-100 hover:border-orange-500 bg-white transition-all flex items-center gap-6 group text-left"
                        >
                          <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-600 group-hover:scale-110 transition-transform">
                            <Home className="w-8 h-8" />
                          </div>
                          <div>
                            <div className="font-bold text-lg text-navy-900">Livraison</div>
                            <p className="text-xs text-gray-500">Livraison rapide à domicile</p>
                          </div>
                          <ArrowRight className="w-5 h-5 ml-auto text-gray-300 group-hover:text-orange-600 transition-colors" />
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {view === 'info' && (
                    <motion.div
                      key="info"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-8"
                    >
                      <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-6">
                        <div className="space-y-4">
                          <div>
                            <label className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-2 block">Nom Complet</label>
                            <input
                              type="text"
                              value={customerName}
                              onChange={(e) => setCustomerName(e.target.value)}
                              placeholder="Votre nom"
                              className="w-full bg-gray-50 border-0 rounded-2xl px-6 py-4 outline-none focus:ring-2 ring-navy-900/10 text-navy-900 font-medium"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-2 block">Numéro de Téléphone</label>
                            <input
                              type="tel"
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              placeholder="06 00 00 00 00"
                              className="w-full bg-gray-50 border-0 rounded-2xl px-6 py-4 outline-none focus:ring-2 ring-navy-900/10 text-navy-900 font-medium"
                            />
                          </div>
                        </div>

                        <div className={`p-4 rounded-2xl flex items-center gap-4 ${orderType === 'Livraison' ? 'bg-orange-50 text-orange-700' : 'bg-navy-50 text-navy-900'}`}>
                          {orderType === 'Livraison' ? <Home className="w-5 h-5" /> : <Store className="w-5 h-5" />}
                          <div className="text-xs font-bold">MODE: {orderType?.toUpperCase()}</div>
                          <button onClick={() => setView('type')} className="ml-auto text-[10px] underline uppercase tracking-widest opacity-60">Modifier</button>
                        </div>

                        {error && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            className="text-red-500 text-xs font-bold text-center bg-red-50 p-3 rounded-xl border border-red-100"
                          >
                            {error}
                          </motion.div>
                        )}
                      </div>

                      <div className="bg-navy-900 rounded-3xl p-6 text-white space-y-4 shadow-xl shadow-navy-900/20">
                        <div className="flex justify-between items-center opacity-80 text-sm">
                          <span>Sous-total</span>
                          <span>{cartTotal} DH</span>
                        </div>
                        <div className="flex justify-between items-center opacity-80 text-sm">
                          <span>Livraison</span>
                          <span>{orderType === 'Livraison' ? 'Selon zone' : 'Gratuit'}</span>
                        </div>
                        <div className="flex justify-between items-center text-xl font-bold pt-4 border-t border-white/10">
                          <span>Total à payer</span>
                          <span>{cartTotal} DH</span>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {view === 'success' && (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-20 space-y-8"
                    >
                      <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center text-green-500 mx-auto shadow-inner">
                        <CheckCircle2 className="w-12 h-12" />
                      </div>
                      <div>
                        <h4 className="font-serif text-3xl text-navy-900 mb-2">C'est en cuisine !</h4>
                        <p className="text-gray-500">Commande n° <span className="font-bold text-navy-900 text-lg">{lastOrderDetails?.orderNumber}</span></p>
                        <p className="text-sm text-gray-400 mt-4 leading-relaxed">Nous préparons vos burgers avec amour. Vous recevrez un appel pour confirmer les détails.</p>
                      </div>
                      <Button onClick={resetAndClose} className="w-full bg-navy-900 text-white rounded-2xl py-6 text-sm tracking-widest font-bold shadow-lg">FERMER</Button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Footer Buttons */}
              {items.length > 0 && view !== 'success' && (
                <div className="p-6 border-t border-gray-100 bg-white shrink-0">
                  {view === 'cart' && (
                    <div className="space-y-4">
                      <div className="flex justify-between items-center text-lg font-bold text-navy-900">
                        <span>Total de votre panier</span>
                        <span>{cartTotal} DH</span>
                      </div>
                      <Button
                        onClick={() => {
                          toggleCart();
                          router.push('/checkout');
                        }}
                        className="w-full bg-navy-900 text-white rounded-full py-7 text-sm tracking-widest font-bold hover:bg-navy-800 shadow-xl transition-all active:scale-95"
                      >
                        VALIDER MON PANIER
                      </Button>
                    </div>
                  )}
                  {view === 'info' && (
                    <Button
                      disabled={isPlacingOrder}
                      onClick={handleCheckoutSubmit}
                      className="w-full bg-navy-900 text-white rounded-full py-7 text-sm tracking-widest font-bold hover:bg-navy-800 shadow-xl"
                    >
                      {isPlacingOrder ? "CONFIRMATION EN COURS..." : `CONFIRMER LA COMMANDE • ${cartTotal} DH`}
                    </Button>
                  )}
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
