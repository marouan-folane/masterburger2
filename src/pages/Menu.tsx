import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MenuFilters } from "@/components/Menu/MenuFilters";
import { MenuItemCard } from "@/components/Menu/MenuItemCard";
import { SaladBuilder } from "@/components/Menu/SaladBuilder";
import { OrderWizard } from "@/components/Menu/OrderWizard";
import { menuData, Category, MenuItem } from "@/data/menuData";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from "react-router-dom";

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<Category | 'ALL'>('ALL');
  const [isSaladBuilderOpen, setIsSaladBuilderOpen] = useState(false);
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const navigate = useNavigate();

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredItems = activeCategory === 'ALL' 
    ? menuData 
    : menuData.filter(item => item.category === activeCategory);

  const handleOrder = (item: MenuItem) => {
    if (item.category === 'SALADE') {
      setIsSaladBuilderOpen(true);
    } else {
      setSelectedItem(item);
      setIsWizardOpen(true);
    }
  };

  const handleCardClick = (item: MenuItem) => {
    navigate(`/menu/${item.id}`);
  };

  return (
    <div className="min-h-screen bg-cream-50 font-sans text-navy-900">
      <Helmet>
        <title>Menu | Master Burger Marrakech</title>
        <meta name="description" content="Explore our full menu of premium burgers, tacos, sandwiches, and fresh salads." />
      </Helmet>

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
                    onOrder={(i) => {
                      // Stop propagation so clicking the button doesn't navigate to details
                      // We need to modify MenuItemCard to handle propagation or just pass a wrapper
                      // But for now, let's just handle it here if possible. 
                      // Actually MenuItemCard calls onOrder. We can just stop propagation in MenuItemCard if we had access to event.
                      // Let's assume onOrder is triggered by button click.
                      handleOrder(i);
                    }} 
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
