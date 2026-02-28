import { ArrowRight } from "lucide-react";
import { MenuItemCard } from "@/components/Menu/MenuItemCard";
import { menuData } from "@/data/menuData";
import { useNavigate } from "react-router-dom";

export function RecipeGrid() {
  const navigate = useNavigate();
  // Select 4 popular items from menuData
  const popularItems = menuData.filter(item => item.isPopular).slice(0, 4);

  return (
    <section className="py-20 px-6 bg-cream-50" id="menu">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="font-serif text-4xl md:text-5xl text-navy-900 mb-4 italic">
              Our Favorites
            </h2>
            <p className="text-xs font-bold tracking-widest text-gray-500 uppercase">
              TOP PICKS THIS WEEK
            </p>
          </div>
          <div className="hidden md:flex space-x-2">
            <button className="p-3 rounded-full border border-gray-200 hover:bg-white transition-colors">
              <ArrowRight className="w-4 h-4 rotate-180" />
            </button>
            <button className="p-3 rounded-full border border-gray-200 hover:bg-white transition-colors">
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {popularItems.map((item) => (
            <div key={item.id} onClick={() => navigate(`/menu/${item.id}`)} className="cursor-pointer h-full">
              <MenuItemCard 
                item={item} 
                onOrder={(i) => navigate(`/menu/${i.id}`)} 
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
