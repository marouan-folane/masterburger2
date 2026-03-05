"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check, Salad, Carrot, Leaf, Fish, Drumstick, Utensils, Wheat, Bean } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";

interface SaladBuilderProps {
  isOpen: boolean;
  onClose: () => void;
}

const saladIngredients = [
  { name: "Tomate cerise", icon: <div className="w-4 h-4 bg-red-500 rounded-full" /> },
  { name: "Salade", icon: <Leaf className="w-4 h-4 text-green-500" /> },
  { name: "Thon", icon: <Fish className="w-4 h-4 text-blue-400" /> },
  { name: "Pates", icon: <Utensils className="w-4 h-4 text-yellow-600" /> },
  { name: "Poulet", icon: <Drumstick className="w-4 h-4 text-orange-400" /> },
  { name: "Carotte", icon: <Carrot className="w-4 h-4 text-orange-500" /> },
  { name: "Haricot vert", icon: <div className="w-4 h-1 bg-green-600 rounded-full rotate-45" /> },
  { name: "Brocoli", icon: <div className="w-4 h-4 bg-green-700 rounded-full" /> },
  { name: "Riz", icon: <div className="w-4 h-4 bg-white border border-gray-300 rounded-full" /> },
  { name: "Ebly", icon: <Wheat className="w-4 h-4 text-yellow-500" /> },
  { name: "Lentilles", icon: <div className="w-3 h-3 bg-brown-600 rounded-full" /> },
  { name: "Poivrons", icon: <div className="w-4 h-4 bg-red-600 rounded-lg" /> },
  { name: "Maïs", icon: <div className="w-3 h-3 bg-yellow-400 rounded-full" /> },
  { name: "Pois chiche", icon: <div className="w-3 h-3 bg-yellow-200 rounded-full border border-yellow-400" /> },
  { name: "Pomme de terre", icon: <div className="w-4 h-3 bg-yellow-700 rounded-full" /> },
  { name: "Courgette", icon: <div className="w-4 h-4 bg-green-400 rounded-full" /> },
  { name: "Concombre", icon: <div className="w-4 h-4 bg-green-300 rounded-full" /> }
];

export function SaladBuilder({ isOpen, onClose }: SaladBuilderProps) {
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([]);
  const [specialInstructions, setSpecialInstructions] = useState("");
  const { addItem } = useCart();

  // Reset selection when closed
  useEffect(() => {
    if (!isOpen) {
      setSelectedIngredients([]);
      setSpecialInstructions("");
    }
  }, [isOpen]);

  const toggleIngredient = (ingredient: string) => {
    if (selectedIngredients.includes(ingredient)) {
      setSelectedIngredients(prev => prev.filter(i => i !== ingredient));
    } else {
      setSelectedIngredients(prev => [...prev, ingredient]);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-navy-900/40 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 w-full md:w-[500px] bg-white z-50 shadow-2xl flex flex-col h-full"
          >
            {/* Header */}
            <div className="p-8 border-b border-gray-100 flex justify-between items-center bg-cream-50 shrink-0">
              <div>
                <span className="text-[10px] font-bold tracking-widest text-gray-400 uppercase block mb-1">
                  CUSTOMIZE YOUR
                </span>
                <h2 className="font-serif text-3xl text-navy-900 flex items-center gap-2">
                  <Salad className="w-6 h-6" /> Home Salade
                </h2>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-white rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-gray-400" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-8">
              <p className="text-gray-500 text-sm mb-8">
                Select your favorite ingredients to build your perfect salad bowl.
                Base price includes up to 5 toppings.
              </p>

              <div className="grid grid-cols-2 gap-3 pb-8">
                {saladIngredients.map((item) => {
                  const isSelected = selectedIngredients.includes(item.name);
                  return (
                    <button
                      key={item.name}
                      onClick={() => toggleIngredient(item.name)}
                      className={`
                        relative p-4 rounded-xl text-left transition-all duration-200 border flex items-center gap-3
                        ${isSelected
                          ? "bg-navy-900 text-white border-navy-900 shadow-lg scale-[1.02]"
                          : "bg-white text-gray-600 border-gray-100 hover:border-gray-200 hover:bg-gray-50"
                        }
                      `}
                    >
                      <div className={`p-2 rounded-full ${isSelected ? 'bg-white/10' : 'bg-gray-100'}`}>
                        {item.icon}
                      </div>
                      <span className="text-sm font-medium">{item.name}</span>
                      {isSelected && (
                        <div className="absolute top-3 right-3">
                          <Check className="w-3 h-3" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Special Instructions */}
              <div className="border-t border-gray-100 pt-8">
                <label className="text-xs font-bold tracking-widest text-gray-400 uppercase block mb-3">
                  Special Instructions
                </label>
                <textarea
                  value={specialInstructions}
                  onChange={(e) => setSpecialInstructions(e.target.value)}
                  className="w-full p-4 rounded-xl border border-gray-200 focus:border-navy-900 focus:ring-0 text-sm text-navy-900 placeholder:text-gray-300 resize-none"
                  rows={3}
                  placeholder="Any allergies or special requests?"
                />
              </div>
            </div>

            {/* Footer */}
            <div className="p-8 border-t border-gray-100 bg-white shrink-0">
              <div className="flex justify-between items-center mb-6">
                <span className="text-sm text-gray-500">
                  {selectedIngredients.length} ingredients selected
                </span>
                <span className="font-serif text-2xl font-bold text-navy-900">
                  28 DH
                </span>
              </div>
              <Button
                onClick={() => {
                  addItem({
                    id: `sal1-${Date.now()}`,
                    title: "Home Salade Custom",
                    price: 28,
                    category: "SALADE",
                    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=800&auto=format&fit=crop",
                    description: selectedIngredients.join(", ")
                  }, 1, { ingredients: selectedIngredients, instructions: specialInstructions });
                  onClose();
                }}
                className="w-full bg-navy-900 text-white rounded-full py-6 text-xs tracking-widest font-bold hover:bg-navy-800"
              >
                ADD TO ORDER
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
