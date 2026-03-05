"use client";

import Image from "next/image";
import { MenuItem } from "@/data/menuData";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useCart } from "@/context/CartContext";

interface MenuItemCardProps {
  item: MenuItem;
  onOrder: (item: MenuItem) => void;
}

export function MenuItemCard({ item, onOrder }: MenuItemCardProps) {
  const { addItem } = useCart();

  return (
    <div className="group bg-white rounded-3xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 flex flex-col h-full">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={item.image || '/burger-placeholder.png'}
          alt={item.title || 'Master Burger Product'}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4 flex gap-2">
          {item.isPopular && (
            <Badge className="bg-navy-900 text-white border-0 backdrop-blur-sm font-bold tracking-wider text-[10px]">
              POPULAR
            </Badge>
          )}
          {item.isNew && (
            <Badge className="bg-green-600 text-white border-0 backdrop-blur-sm font-bold tracking-wider text-[10px]">
              NEW
            </Badge>
          )}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6 gap-3">
          <Button
            onClick={(e) => {
              e.stopPropagation();
              onOrder(item);
            }}
            className="bg-white text-navy-900 hover:bg-cream-50 rounded-full font-bold tracking-widest text-xs"
          >
            ADD TO ORDER
          </Button>

          <Button
            onClick={(e) => {
              e.stopPropagation();
              addItem(item);
            }}
            className="bg-navy-900 text-white hover:bg-navy-800 rounded-full w-10 h-10 p-0 flex items-center justify-center"
            title="Quick Add to Cart"
          >
            <Plus className="w-5 h-5" />
          </Button>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-serif text-xl text-navy-900 group-hover:text-gray-600 transition-colors">
            {item.title}
          </h3>
          <span className="font-serif text-lg font-bold text-navy-900 whitespace-nowrap">
            {item.price} DH
          </span>
        </div>

        {item.description && (
          <p className="text-xs text-gray-500 leading-relaxed mb-4 flex-grow">
            {item.description}
          </p>
        )}

        <div className="mt-auto pt-4 border-t border-gray-50 flex justify-between items-center">
          <span className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">
            {item.category}
          </span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              addItem(item);
            }}
            className="w-8 h-8 rounded-full bg-cream-100 flex items-center justify-center text-navy-900 hover:bg-navy-900 hover:text-white transition-colors md:hidden"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
