import { Helmet } from "react-helmet-async";
import { Search, Filter, Eye, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";

const orders = [
  { id: "#ORD-7352", date: "Feb 28, 2026", customer: "Ahmed Benali", items: 3, total: "85 DH", status: "Preparing", payment: "Cash" },
  { id: "#ORD-7351", date: "Feb 28, 2026", customer: "Sarah Idrissi", items: 1, total: "129 DH", status: "Delivered", payment: "Card" },
  { id: "#ORD-7350", date: "Feb 27, 2026", customer: "Karim Tazi", items: 3, total: "135 DH", status: "Delivered", payment: "Cash" },
  { id: "#ORD-7349", date: "Feb 27, 2026", customer: "Yasmine Oualid", items: 2, total: "33 DH", status: "Cancelled", payment: "Card" },
  { id: "#ORD-7348", date: "Feb 27, 2026", customer: "Omar Fassi", items: 4, total: "210 DH", status: "Delivered", payment: "Cash" },
  { id: "#ORD-7347", date: "Feb 26, 2026", customer: "Leila Amrani", items: 1, total: "45 DH", status: "Delivered", payment: "Card" },
];

export default function AdminOrders() {
  return (
    <div className="space-y-6">
      <Helmet>
        <title>Orders | Master Admin</title>
      </Helmet>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Orders Management</h1>
          <p className="text-gray-500">Track and manage customer orders.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Filter className="w-4 h-4" /> Filter
          </Button>
          <Button className="bg-navy-900 text-white hover:bg-navy-800">
            Export Orders
          </Button>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search orders..." 
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-navy-900/20 focus:border-navy-900 transition-all"
          />
        </div>
        <select className="px-4 py-2 rounded-lg border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-navy-900/20">
          <option>All Status</option>
          <option>Preparing</option>
          <option>Delivered</option>
          <option>Cancelled</option>
        </select>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-gray-500 font-medium border-b border-gray-100">
              <tr>
                <th className="px-6 py-4">Order ID</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Items</th>
                <th className="px-6 py-4">Total</th>
                <th className="px-6 py-4">Payment</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50 transition-colors group">
                  <td className="px-6 py-4 font-medium text-navy-900">{order.id}</td>
                  <td className="px-6 py-4 text-gray-500">{order.date}</td>
                  <td className="px-6 py-4 font-medium">{order.customer}</td>
                  <td className="px-6 py-4 text-gray-500">{order.items} items</td>
                  <td className="px-6 py-4 font-bold text-navy-900">{order.total}</td>
                  <td className="px-6 py-4 text-gray-500">{order.payment}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      order.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                      order.status === 'Preparing' ? 'bg-blue-100 text-blue-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 hover:text-navy-900">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 hover:text-navy-900">
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        <div className="p-4 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500">
          <span>Showing 1-6 of 24 orders</span>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled>Previous</Button>
            <Button variant="outline" size="sm">Next</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
