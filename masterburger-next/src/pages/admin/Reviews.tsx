import { Helmet } from "react-helmet-async";
import { Search, Star, MessageSquare, ThumbsUp, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";

const reviews = [
  { 
    id: 1, 
    customer: "Fatima Zahra", 
    rating: 5, 
    date: "2 hours ago", 
    comment: "Absolutely delicious! The Master Feast was perfect for our family gathering. Will definitely order again.",
    item: "The Master Feast",
    status: "Published"
  },
  { 
    id: 2, 
    customer: "Mehdi Alaoui", 
    rating: 4, 
    date: "5 hours ago", 
    comment: "Great burger, but the fries were a bit cold. Delivery was fast though.",
    item: "Cheese Burger",
    status: "Published"
  },
  { 
    id: 3, 
    customer: "Sofia Bennani", 
    rating: 5, 
    date: "1 day ago", 
    comment: "Best tacos in Marrakech! The sauce is amazing.",
    item: "Tacos Mix",
    status: "Published"
  },
  { 
    id: 4, 
    customer: "Anonymous", 
    rating: 2, 
    date: "2 days ago", 
    comment: "Order took too long to arrive.",
    item: "Family Box Deluxe",
    status: "Pending"
  },
];

export default function AdminReviews() {
  return (
    <div className="space-y-6">
      <Helmet>
        <title>Reviews | Master Admin</title>
      </Helmet>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Customer Reviews</h1>
          <p className="text-gray-500">Monitor and respond to customer feedback.</p>
        </div>
        <div className="flex gap-2">
          <div className="bg-white px-4 py-2 rounded-lg border border-gray-200 flex items-center gap-2 shadow-sm">
            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
            <span className="font-bold text-navy-900">4.8</span>
            <span className="text-gray-400 text-sm">/ 5.0</span>
          </div>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search reviews..." 
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-navy-900/20 focus:border-navy-900 transition-all"
          />
        </div>
        <select className="px-4 py-2 rounded-lg border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-navy-900/20">
          <option>All Ratings</option>
          <option>5 Stars</option>
          <option>4 Stars</option>
          <option>3 Stars</option>
          <option>2 Stars</option>
          <option>1 Star</option>
        </select>
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        {reviews.map((review) => (
          <div key={review.id} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-cream-100 flex items-center justify-center font-bold text-navy-900">
                  {review.customer.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-navy-900 text-sm">{review.customer}</h3>
                  <p className="text-xs text-gray-500">{review.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-4 h-4 ${i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200'}`} 
                  />
                ))}
              </div>
            </div>

            <div className="mb-4">
              <p className="text-gray-600 text-sm leading-relaxed">"{review.comment}"</p>
              <div className="mt-2 flex items-center gap-2">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Ordered:</span>
                <span className="text-xs font-medium text-navy-900 bg-gray-50 px-2 py-1 rounded">{review.item}</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-50">
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="text-xs h-8 gap-2">
                  <MessageSquare className="w-3 h-3" /> Reply
                </Button>
                <Button variant="ghost" size="sm" className="text-xs h-8 gap-2 text-gray-500">
                  <ThumbsUp className="w-3 h-3" /> Helpful
                </Button>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                  review.status === 'Published' ? 'bg-green-50 text-green-700' : 'bg-yellow-50 text-yellow-700'
                }`}>
                  {review.status}
                </span>
                <button className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-navy-900">
                  <MoreHorizontal className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
