import { Category } from "@/data/menuData";
import { cn } from "@/lib/utils";

interface MenuFiltersProps {
  activeCategory: Category | 'ALL';
  onCategoryChange: (category: Category | 'ALL') => void;
}

const categories: (Category | 'ALL')[] = ['ALL', 'BURGER', 'TACOS', 'SANDWICH', 'POUTINE', 'SALADE', 'PASTA', 'DESSERT', 'DRINK'];

export function MenuFilters({ activeCategory, onCategoryChange }: MenuFiltersProps) {
  return (
    <div className="flex overflow-x-auto pb-4 mb-8 gap-2 scrollbar-hide">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onCategoryChange(cat)}
          className={cn(
            "px-6 py-2 rounded-full text-xs font-bold tracking-widest uppercase whitespace-nowrap transition-all duration-300",
            activeCategory === cat
              ? "bg-navy-900 text-white shadow-md"
              : "bg-white text-gray-500 hover:bg-gray-100 border border-gray-200"
          )}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
