import { Helmet } from "react-helmet-async";
import { Search, Plus, Edit, Trash2, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { menuData } from "@/data/menuData";

export default function AdminProducts() {
  return (
    <div className="space-y-6">
      <Helmet>
        <title>Products | Master Admin</title>
      </Helmet>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Products Management</h1>
          <p className="text-gray-500">Manage your menu items and inventory.</p>
        </div>
        <Button className="bg-navy-900 text-white hover:bg-navy-800 gap-2">
          <Plus className="w-4 h-4" /> Add Product
        </Button>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search products..." 
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-navy-900/20 focus:border-navy-900 transition-all"
          />
        </div>
        <select className="px-4 py-2 rounded-lg border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-navy-900/20">
          <option>All Categories</option>
          <option>Burger</option>
          <option>Tacos</option>
          <option>Sandwich</option>
          <option>Salad</option>
        </select>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {menuData.map((item) => (
          <div key={item.id} className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden group hover:shadow-md transition-shadow">
            <div className="relative aspect-video overflow-hidden">
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute top-2 right-2">
                <button className="p-2 bg-white/90 backdrop-blur-sm rounded-lg hover:bg-white text-gray-600 hover:text-navy-900 shadow-sm">
                  <MoreHorizontal className="w-4 h-4" />
                </button>
              </div>
              {item.isPopular && (
                <span className="absolute top-2 left-2 px-2 py-1 bg-navy-900 text-white text-[10px] font-bold tracking-wider rounded">POPULAR</span>
              )}
            </div>
            
            <div className="p-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <span className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">{item.category}</span>
                  <h3 className="font-bold text-navy-900 line-clamp-1">{item.title}</h3>
                </div>
                <span className="font-bold text-navy-900">{item.price} DH</span>
              </div>
              
              <p className="text-xs text-gray-500 line-clamp-2 mb-4 h-8">
                {item.description || "No description available."}
              </p>
              
              <div className="flex gap-2 pt-4 border-t border-gray-50">
                <Button variant="outline" size="sm" className="flex-1 text-xs h-8 gap-2">
                  <Edit className="w-3 h-3" /> Edit
                </Button>
                <Button variant="outline" size="sm" className="w-8 h-8 p-0 text-red-500 hover:text-red-600 hover:bg-red-50 border-red-100">
                  <Trash2 className="w-3 h-3" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
