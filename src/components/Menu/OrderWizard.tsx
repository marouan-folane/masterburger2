"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronRight, Check, ArrowLeft, Droplets } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MenuItem } from "@/data/menuData";
import { api } from "@/lib/api";
import { useCart } from "@/context/CartContext";

interface OrderWizardProps {
  isOpen: boolean;
  onClose: () => void;
  mainItem: MenuItem | null;
}

type Step = 'MAIN' | 'SAUCE' | 'DRINK' | 'DESSERT' | 'REVIEW';

const sauceOptions = [
  { name: "Algérienne", image: "https://images.unsplash.com/photo-1585257567790-272e25adfc82?q=80&w=200&auto=format&fit=crop" },
  { name: "Biggy", image: "https://images.unsplash.com/photo-1563514937213-b56950275816?q=80&w=200&auto=format&fit=crop" },
  { name: "Samouraï", image: "https://images.unsplash.com/photo-1588657476831-27ce9e782ea5?q=80&w=200&auto=format&fit=crop" },
  { name: "Marocaine", image: "https://images.unsplash.com/photo-1510166089176-b57564a5f70d?q=80&w=200&auto=format&fit=crop" },
  { name: "Blanche", image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?q=80&w=200&auto=format&fit=crop" },
  { name: "Mayonnaise", image: "https://images.unsplash.com/photo-1591871216016-a3632314336c?q=80&w=200&auto=format&fit=crop" },
  { name: "Ketchup", image: "https://images.unsplash.com/photo-1506159904225-b40bfa6f5a34?q=80&w=200&auto=format&fit=crop" },
  { name: "Barbecue", image: "https://images.unsplash.com/photo-1620082103432-8dfb54784a6c?q=80&w=200&auto=format&fit=crop" },
  { name: "Fromagère", image: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?q=80&w=200&auto=format&fit=crop" },
];

export function OrderWizard({ isOpen, onClose, mainItem }: OrderWizardProps) {
  const router = useRouter();
  const [step, setStep] = useState<Step>('MAIN');
  const [selectedSauces, setSelectedSauces] = useState<string[]>([]);
  const [selectedDrink, setSelectedDrink] = useState<MenuItem | null>(null);
  const [selectedDessert, setSelectedDessert] = useState<MenuItem | null>(null);
  const [drinks, setDrinks] = useState<MenuItem[]>([]);
  const [desserts, setDesserts] = useState<MenuItem[]>([]);

  useEffect(() => {
    if (isOpen) {
      const loadOptions = async () => {
        try {
          const drinkData = await api.getProductsByCategory('DRINK');
          const dessertData = await api.getProductsByCategory('DESSERT');
          setDrinks(drinkData);
          setDesserts(dessertData);
        } catch (err) {
          console.error("Failed to load order options:", err);
        }
      };
      loadOptions();
    }
  }, [isOpen]);

  const { addItem, toggleCart } = useCart();
  if (!mainItem) return null;

  const hasSauceStep = mainItem.category === 'BURGER' || mainItem.category === 'TACOS' || mainItem.category === 'SANDWICH';

  const total = Number(mainItem.price) + (selectedDrink ? Number(selectedDrink.price) : 0) + (selectedDessert ? Number(selectedDessert.price) : 0);

  const handleNext = () => {
    if (step === 'MAIN') setStep(hasSauceStep ? 'SAUCE' : 'DRINK');
    else if (step === 'SAUCE') setStep('DRINK');
    else if (step === 'DRINK') setStep('DESSERT');
    else if (step === 'DESSERT') setStep('REVIEW');
  };

  const handleBack = () => {
    if (step === 'REVIEW') setStep('DESSERT');
    else if (step === 'DESSERT') setStep('DRINK');
    else if (step === 'DRINK') setStep(hasSauceStep ? 'SAUCE' : 'MAIN');
    else if (step === 'SAUCE') setStep('MAIN');
  };

  const handleOrder = () => {
    // Add main item
    addItem({
      ...mainItem,
      description: selectedSauces.length > 0 ? `${mainItem.description ? mainItem.description + ' - ' : ''}Sauces: ${selectedSauces.join(', ')}` : mainItem.description
    });

    if (selectedDrink) addItem(selectedDrink);
    if (selectedDessert) addItem(selectedDessert);

    onClose();
    setStep('MAIN');
    setSelectedDrink(null);
    setSelectedDessert(null);
    setSelectedSauces([]);

    // Open cart to show user their items briefly, but redirect straight to checkout
    router.push('/checkout');
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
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
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-x-0 bottom-0 h-[90vh] bg-white z-50 rounded-t-3xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-cream-50 shrink-0">
              <div className="flex items-center gap-4">
                {step !== 'MAIN' && (
                  <button onClick={handleBack} className="p-2 hover:bg-white rounded-full transition-colors">
                    <ArrowLeft className="w-5 h-5 text-gray-500" />
                  </button>
                )}
                <div>
                  <span className="text-[10px] font-bold tracking-widest text-gray-400 uppercase block mb-1">
                    STEP {step === 'MAIN' ? 1 : step === 'SAUCE' ? 2 : step === 'DRINK' ? (hasSauceStep ? 3 : 2) : step === 'DESSERT' ? (hasSauceStep ? 4 : 3) : (hasSauceStep ? 5 : 4)} OF {hasSauceStep ? 5 : 4}
                  </span>
                  <h2 className="font-serif text-2xl text-navy-900">
                    {step === 'MAIN' && "Confirm Selection"}
                    {step === 'SAUCE' && "Choose your Sauces (Max 2)"}
                    {step === 'DRINK' && "Add a Refreshing Drink"}
                    {step === 'DESSERT' && "Something Sweet?"}
                    {step === 'REVIEW' && "Review Order"}
                  </h2>
                </div>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-white rounded-full transition-colors">
                <X className="w-5 h-5 text-gray-400" />
              </button>
            </div>

            {/* Progress Bar */}
            <div className="h-1 bg-gray-100 w-full">
              <motion.div
                className="h-full bg-navy-900"
                initial={{ width: "25%" }}
                animate={{
                  width: step === 'MAIN' ? (hasSauceStep ? "20%" : "25%") :
                    step === 'SAUCE' ? "40%" :
                      step === 'DRINK' ? (hasSauceStep ? "60%" : "50%") :
                        step === 'DESSERT' ? (hasSauceStep ? "80%" : "75%") : "100%"
                }}
              />
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6 md:p-10 bg-gray-50/50">

              {/* STEP 1: MAIN */}
              {step === 'MAIN' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center text-center space-y-8 py-8"
                >
                  <div className="relative group">
                    <div className="absolute inset-0 bg-navy-900 rounded-full blur-2xl opacity-20 group-hover:opacity-30 transition-opacity" />
                    <img src={mainItem.image} alt={mainItem.title} className="relative w-64 h-64 object-cover rounded-full shadow-2xl ring-8 ring-white" />
                  </div>
                  <div>
                    <h3 className="font-serif text-4xl text-navy-900 mb-3">{mainItem.title}</h3>
                    <p className="text-gray-500 max-w-md mx-auto text-lg leading-relaxed">{mainItem.description}</p>
                  </div>
                  <div className="text-3xl font-bold text-navy-900 bg-white px-8 py-3 rounded-full shadow-sm border border-gray-100">
                    {mainItem.price} DH
                  </div>
                </motion.div>
              )}

              {/* STEP 1.5: SAUCES */}
              {step === 'SAUCE' && (
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  animate="show"
                  className="grid grid-cols-2 md:grid-cols-3 gap-4"
                >
                  {sauceOptions.map(sauce => (
                    <motion.button
                      key={sauce.name}
                      variants={itemVariants}
                      onClick={() => {
                        setSelectedSauces(prev => {
                          if (prev.includes(sauce.name)) {
                            return prev.filter(s => s !== sauce.name);
                          } else {
                            if (prev.length >= 2) return prev;
                            return [...prev, sauce.name];
                          }
                        });
                      }}
                      className={`relative p-4 rounded-2xl border-2 text-center transition-all flex flex-col items-center justify-center gap-3 bg-white
                        ${selectedSauces.includes(sauce.name) ? 'border-navy-900 ring-4 ring-navy-900/5' : 'border-transparent hover:border-gray-200 shadow-sm'}`}
                    >
                      <div className={`w-14 h-14 rounded-full overflow-hidden border-2 ${selectedSauces.includes(sauce.name) ? 'border-navy-900' : 'border-transparent'}`}>
                        <img src={sauce.image} alt={sauce.name} className="w-full h-full object-cover" />
                      </div>
                      <span className="font-bold text-sm text-navy-900">{sauce.name}</span>
                      {selectedSauces.includes(sauce.name) && (
                        <div className="absolute top-2 right-2 bg-navy-900 text-white p-1 rounded-full">
                          <Check className="w-3 h-3" />
                        </div>
                      )}
                    </motion.button>
                  ))}
                </motion.div>
              )}

              {/* STEP 2: DRINKS */}
              {step === 'DRINK' && (
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  animate="show"
                  className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
                >
                  <motion.button
                    variants={itemVariants}
                    onClick={() => setSelectedDrink(null)}
                    className={`p-6 rounded-2xl border-2 text-center transition-all flex flex-col items-center justify-center gap-4 h-full bg-white
                      ${!selectedDrink ? 'border-navy-900 ring-4 ring-navy-900/5' : 'border-transparent hover:border-gray-200 shadow-sm'}`}
                  >
                    <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 font-bold text-xs">
                      NONE
                    </div>
                    <span className="font-bold text-sm">No Drink</span>
                  </motion.button>

                  {drinks.map(drink => (
                    <motion.button
                      key={drink.id}
                      variants={itemVariants}
                      onClick={() => setSelectedDrink(drink)}
                      className={`relative p-4 rounded-2xl border-2 text-left transition-all overflow-hidden group bg-white
                        ${selectedDrink?.id === drink.id ? 'border-navy-900 ring-4 ring-navy-900/5' : 'border-transparent hover:border-gray-200 shadow-sm'}`}
                    >
                      <div className="aspect-square rounded-xl overflow-hidden mb-4 bg-gray-100">
                        <img src={drink.image} alt={drink.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      </div>
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="font-bold text-navy-900 block mb-1">{drink.title}</span>
                          <span className="text-xs font-bold text-gray-500 bg-gray-100 px-2 py-1 rounded-full">{drink.price} DH</span>
                        </div>
                        {selectedDrink?.id === drink.id && (
                          <div className="bg-navy-900 text-white p-1 rounded-full">
                            <Check className="w-3 h-3" />
                          </div>
                        )}
                      </div>
                    </motion.button>
                  ))}
                </motion.div>
              )}

              {/* STEP 3: DESSERTS */}
              {step === 'DESSERT' && (
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  animate="show"
                  className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
                >
                  <motion.button
                    variants={itemVariants}
                    onClick={() => setSelectedDessert(null)}
                    className={`p-6 rounded-2xl border-2 text-center transition-all flex flex-col items-center justify-center gap-4 h-full bg-white
                      ${!selectedDessert ? 'border-navy-900 ring-4 ring-navy-900/5' : 'border-transparent hover:border-gray-200 shadow-sm'}`}
                  >
                    <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 font-bold text-xs">
                      NONE
                    </div>
                    <span className="font-bold text-sm">No Dessert</span>
                  </motion.button>

                  {desserts.map(dessert => (
                    <motion.button
                      key={dessert.id}
                      variants={itemVariants}
                      onClick={() => setSelectedDessert(dessert)}
                      className={`relative p-4 rounded-2xl border-2 text-left transition-all overflow-hidden group bg-white
                        ${selectedDessert?.id === dessert.id ? 'border-navy-900 ring-4 ring-navy-900/5' : 'border-transparent hover:border-gray-200 shadow-sm'}`}
                    >
                      <div className="aspect-square rounded-xl overflow-hidden mb-4 bg-gray-100">
                        <img src={dessert.image} alt={dessert.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      </div>
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="font-bold text-navy-900 block mb-1">{dessert.title}</span>
                          <span className="text-xs font-bold text-gray-500 bg-gray-100 px-2 py-1 rounded-full">{dessert.price} DH</span>
                        </div>
                        {selectedDessert?.id === dessert.id && (
                          <div className="bg-navy-900 text-white p-1 rounded-full">
                            <Check className="w-3 h-3" />
                          </div>
                        )}
                      </div>
                    </motion.button>
                  ))}
                </motion.div>
              )}

              {/* STEP 4: REVIEW */}
              {step === 'REVIEW' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="max-w-lg mx-auto bg-white rounded-3xl p-8 shadow-xl border border-gray-100"
                >
                  <h3 className="font-serif text-2xl text-navy-900 mb-6 text-center">Order Summary</h3>

                  <div className="space-y-6">
                    <div className="flex items-center gap-4 pb-6 border-b border-gray-100">
                      <img src={mainItem.image} alt={mainItem.title} className="w-16 h-16 rounded-xl object-cover" />
                      <div className="flex-1">
                        <h4 className="font-bold text-navy-900">{mainItem.title}</h4>
                        <p className="text-xs text-gray-500">Main Course</p>
                        {selectedSauces.length > 0 && (
                          <p className="text-xs text-gray-400 mt-1">Sauces: {selectedSauces.join(', ')}</p>
                        )}
                      </div>
                      <span className="font-bold text-lg">{mainItem.price} DH</span>
                    </div>

                    {selectedDrink && (
                      <div className="flex items-center gap-4 pb-6 border-b border-gray-100">
                        <img src={selectedDrink.image} alt={selectedDrink.title} className="w-16 h-16 rounded-xl object-cover" />
                        <div className="flex-1">
                          <h4 className="font-bold text-navy-900">{selectedDrink.title}</h4>
                          <p className="text-xs text-gray-500">Drink</p>
                        </div>
                        <span className="font-bold text-lg">{selectedDrink.price} DH</span>
                      </div>
                    )}

                    {selectedDessert && (
                      <div className="flex items-center gap-4 pb-6 border-b border-gray-100">
                        <img src={selectedDessert.image} alt={selectedDessert.title} className="w-16 h-16 rounded-xl object-cover" />
                        <div className="flex-1">
                          <h4 className="font-bold text-navy-900">{selectedDessert.title}</h4>
                          <p className="text-xs text-gray-500">Dessert</p>
                        </div>
                        <span className="font-bold text-lg">{selectedDessert.price} DH</span>
                      </div>
                    )}

                    <div className="flex justify-between items-center pt-4">
                      <span className="text-gray-500 font-medium">Total Amount</span>
                      <span className="font-serif text-4xl font-bold text-navy-900">{total} DH</span>
                    </div>
                  </div>
                </motion.div>
              )}

            </div>

            {/* Footer */}
            <div className="p-6 border-t border-gray-100 bg-white shrink-0 flex justify-end items-center gap-4">
              {step === 'REVIEW' ? (
                <Button
                  onClick={handleOrder}
                  className="w-full md:w-auto bg-navy-900 text-white rounded-full px-12 py-6 text-sm tracking-widest font-bold hover:bg-navy-800 shadow-lg hover:shadow-xl transition-all"
                >
                  CONFIRM ORDER • {total} DH
                </Button>
              ) : (
                <Button
                  onClick={handleNext}
                  className="w-full md:w-auto bg-navy-900 text-white rounded-full px-12 py-6 text-sm tracking-widest font-bold hover:bg-navy-800 shadow-lg hover:shadow-xl transition-all flex items-center justify-center"
                >
                  CONTINUE <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
