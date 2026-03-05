import {
    TrendingUp,
    Users,
    ShoppingBag,
    DollarSign,
    ArrowUpRight,
    ArrowDownRight
} from "lucide-react";

const stats = [
    {
        label: "Total Revenue",
        value: "45,231 DH",
        change: "+20.1%",
        trend: "up",
        icon: DollarSign,
        color: "text-green-600",
        bg: "bg-green-50"
    },
    {
        label: "Active Orders",
        value: "12",
        change: "+4",
        trend: "up",
        icon: ShoppingBag,
        color: "text-blue-600",
        bg: "bg-blue-50"
    },
    {
        label: "Total Customers",
        value: "2,345",
        change: "+15.2%",
        trend: "up",
        icon: Users,
        color: "text-purple-600",
        bg: "bg-purple-50"
    },
    {
        label: "Avg. Order Value",
        value: "145 DH",
        change: "-2.3%",
        trend: "down",
        icon: TrendingUp,
        color: "text-orange-600",
        bg: "bg-orange-50"
    }
];

const recentOrders = [
    { id: "#ORD-7352", customer: "Ahmed Benali", items: "2x Cheese Burger, 1x Fries", total: "85 DH", status: "Preparing" },
    { id: "#ORD-7351", customer: "Sarah Idrissi", items: "1x Family Box", total: "129 DH", status: "Delivered" },
    { id: "#ORD-7350", customer: "Karim Tazi", items: "3x Tacos Mix", total: "135 DH", status: "Delivered" },
    { id: "#ORD-7349", customer: "Yasmine Oualid", items: "1x Salad, 1x Water", total: "33 DH", status: "Cancelled" },
];

export default function AdminDashboard() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-navy-900">Dashboard Overview</h1>
                <p className="text-gray-500">Welcome back! Here's what's happening today.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                    <div key={index} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-3 rounded-lg ${stat.bg}`}>
                                <stat.icon className={`w-6 h-6 ${stat.color}`} />
                            </div>
                            <div className={`flex items-center text-xs font-medium ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                                {stat.change}
                                {stat.trend === 'up' ? <ArrowUpRight className="w-3 h-3 ml-1" /> : <ArrowDownRight className="w-3 h-3 ml-1" />}
                            </div>
                        </div>
                        <h3 className="text-gray-500 text-sm font-medium">{stat.label}</h3>
                        <p className="text-2xl font-bold text-navy-900 mt-1">{stat.value}</p>
                    </div>
                ))}
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                    <h2 className="font-bold text-navy-900">Recent Orders</h2>
                    <button className="text-sm text-blue-600 font-medium hover:underline">View All</button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-gray-50 text-gray-500 font-medium">
                            <tr>
                                <th className="px-6 py-4">Order ID</th>
                                <th className="px-6 py-4">Customer</th>
                                <th className="px-6 py-4">Items</th>
                                <th className="px-6 py-4">Total</th>
                                <th className="px-6 py-4">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {recentOrders.map((order) => (
                                <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 font-medium text-navy-900">{order.id}</td>
                                    <td className="px-6 py-4">{order.customer}</td>
                                    <td className="px-6 py-4 text-gray-500">{order.items}</td>
                                    <td className="px-6 py-4 font-medium">{order.total}</td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${order.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                                                order.status === 'Preparing' ? 'bg-blue-100 text-blue-800' :
                                                    'bg-red-100 text-red-800'
                                            }`}>
                                            {order.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
