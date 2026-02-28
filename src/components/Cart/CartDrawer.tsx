import { motion, AnimatePresence } from "motion/react";
import { X, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { useNavigate } from "react-router-dom";

export function CartDrawer() {
  const { items, isCartOpen, toggleCart, updateQuantity, removeItem, cartTotal } = useCart();
  const navigate = useNavigate();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleCart}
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
                <ShoppingBag className="w-5 h-5 text-navy-900" />
                <h2 className="font-serif text-2xl text-navy-900">Your Cart</h2>
              </div>
              <button 
                onClick={toggleCart}
                className="p-2 hover:bg-white rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-gray-400" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-gray-400">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl text-navy-900 mb-2">Your cart is empty</h3>
                    <p className="text-gray-500 text-sm">Looks like you haven't added anything yet.</p>
                  </div>
                  <Button 
                    onClick={() => {
                      toggleCart();
                      navigate('/menu');
                    }}
                    variant="outline"
                  >
                    Browse Menu
                  </Button>
                </div>
              ) : (
                <div className="space-y-6">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-4">
                      <div className="w-20 h-20 rounded-xl overflow-hidden bg-gray-100 shrink-0">
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-1">
                          <h4 className="font-bold text-navy-900 line-clamp-1">{item.title}</h4>
                          <span className="font-bold text-sm whitespace-nowrap">
                            {item.price * item.quantity} DH
                          </span>
                        </div>
                        
                        {/* Options Display */}
                        {(item.selectedOptions?.drink || item.selectedOptions?.dessert) && (
                          <div className="text-xs text-gray-500 mb-2 space-y-0.5">
                            {item.selectedOptions.drink && (
                              <p>+ {item.selectedOptions.drink.title}</p>
                            )}
                            {item.selectedOptions.dessert && (
                              <p>+ {item.selectedOptions.dessert.title}</p>
                            )}
                          </div>
                        )}
                        
                        {item.selectedOptions?.ingredients && (
                          <p className="text-xs text-gray-500 mb-2 line-clamp-1">
                            {item.selectedOptions.ingredients.join(", ")}
                          </p>
                        )}

                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-3 bg-gray-50 rounded-lg p-1">
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-6 h-6 flex items-center justify-center bg-white rounded shadow-sm text-navy-900 hover:bg-gray-100"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-6 h-6 flex items-center justify-center bg-white rounded shadow-sm text-navy-900 hover:bg-gray-100"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <button 
                            onClick={() => removeItem(item.id)}
                            className="text-gray-400 hover:text-red-500 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 border-t border-gray-100 bg-white shrink-0 space-y-4">
                <div className="flex justify-between items-center text-lg font-bold text-navy-900">
                  <span>Total</span>
                  <span>{cartTotal} DH</span>
                </div>
                <Button 
                  className="w-full bg-navy-900 text-white rounded-full py-6 text-sm tracking-widest font-bold hover:bg-navy-800 shadow-lg"
                  onClick={() => alert("Checkout functionality coming soon!")}
                >
                  CHECKOUT
                </Button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
