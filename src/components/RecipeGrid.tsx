"use client";

import { useState, useEffect } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import { MenuItemCard } from "@/components/Menu/MenuItemCard";
import { MenuItem } from "@/data/menuData";
import { api } from "@/lib/api";
import { useRouter } from "next/navigation";

export function RecipeGrid() {
  const router = useRouter();
  const [popularItems, setPopularItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPopular = async () => {
      try {
        setLoading(true);
        const data = await api.getFeaturedProducts();
        setPopularItems(data.slice(0, 4));
      } catch (err) {
        console.error("Failed to load favorites:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPopular();
  }, []);

  return (
    <section className="py-20 px-6 bg-cream-50" id="favorites">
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

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-10 h-10 text-navy-900 animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {popularItems.map((item) => (
              <div key={item.id} onClick={() => router.push(`/menu/${item.id}`)} className="cursor-pointer h-full">
                <MenuItemCard
                  item={item}
                  onOrder={(i) => {
                    // Navigate to details if ordered from home for now
                    router.push(`/menu/${i.id}`);
                  }}
                />
              </div>
            ))}
          </div>
        )}

        {popularItems.length === 0 && !loading && (
          <div className="text-center py-10">
            <p className="text-gray-400 italic">No favorites found at the moment.</p>
          </div>
        )}
      </div>
    </section>
  );
}

