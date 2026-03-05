import { Helmet } from "react-helmet-async";
import { Search, Plus, Phone, MapPin, Star, MoreVertical } from "lucide-react";
import { Button } from "@/components/ui/button";

const drivers = [
  { 
    id: 1, 
    name: "Youssef Alami", 
    status: "Available", 
    phone: "+212 600-123456", 
    rating: 4.8, 
    deliveries: 1240,
    avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=400&auto=format&fit=crop&q=60"
  },
  { 
    id: 2, 
    name: "Hassan Benjelloun", 
    status: "Busy", 
    phone: "+212 600-987654", 
    rating: 4.9, 
    deliveries: 856,
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&auto=format&fit=crop&q=60"
  },
  { 
    id: 3, 
    name: "Rachid El Fassi", 
    status: "Offline", 
    phone: "+212 600-456789", 
    rating: 4.5, 
    deliveries: 2103,
    avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=400&auto=format&fit=crop&q=60"
  },
  { 
    id: 4, 
    name: "Omar Ziyad", 
    status: "Available", 
    phone: "+212 600-789123", 
    rating: 4.7, 
    deliveries: 543,
    avatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=400&auto=format&fit=crop&q=60"
  },
];

export default function AdminDrivers() {
  return (
    <div className="space-y-6">
      <Helmet>
        <title>Drivers | Master Admin</title>
      </Helmet>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Drivers Management</h1>
          <p className="text-gray-500">Manage your delivery fleet.</p>
        </div>
        <Button className="bg-navy-900 text-white hover:bg-navy-800 gap-2">
          <Plus className="w-4 h-4" /> Add Driver
        </Button>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search drivers..." 
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-navy-900/20 focus:border-navy-900 transition-all"
          />
        </div>
      </div>

      {/* Drivers List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {drivers.map((driver) => (
          <div key={driver.id} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-4">
                <img src={driver.avatar} alt={driver.name} className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm" />
                <div>
                  <h3 className="font-bold text-navy-900">{driver.name}</h3>
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                    <span className="font-medium text-navy-900">{driver.rating}</span>
                    <span>({driver.deliveries} deliveries)</span>
                  </div>
                </div>
              </div>
              <button className="text-gray-400 hover:text-navy-900">
                <MoreVertical className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between py-2 border-t border-gray-50">
                <span className="text-gray-500 flex items-center gap-2">
                  <Phone className="w-3 h-3" /> Phone
                </span>
                <span className="font-medium text-navy-900">{driver.phone}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-t border-gray-50">
                <span className="text-gray-500 flex items-center gap-2">
                  <MapPin className="w-3 h-3" /> Status
                </span>
                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                  driver.status === 'Available' ? 'bg-green-100 text-green-800' :
                  driver.status === 'Busy' ? 'bg-orange-100 text-orange-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {driver.status}
                </span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-50 flex gap-2">
              <Button variant="outline" className="flex-1 text-xs h-9">View Profile</Button>
              <Button className="flex-1 bg-navy-900 text-white hover:bg-navy-800 text-xs h-9">Assign Order</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
