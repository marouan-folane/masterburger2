"use client";

import { useState, useEffect } from "react";
import { Star, Trash2, CheckCircle, XCircle, Loader2, User } from "lucide-react";
import { api } from "@/lib/api";

export default function AdminReviewsPage() {
    const [reviews, setReviews] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadReviews();
    }, []);

    const loadReviews = async () => {
        try {
            setLoading(true);
            const response = await fetch('/api/admin/reviews');
            const data = await response.json();
            setReviews(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateStatus = async (id: number, status: string) => {
        try {
            await fetch(`/api/admin/reviews/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status })
            });
            loadReviews();
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async (id: number) => {
        if (confirm('Are you sure you want to delete this review?')) {
            try {
                await fetch(`/api/admin/reviews/${id}`, {
                    method: 'DELETE'
                });
                loadReviews();
            } catch (err) {
                console.error(err);
            }
        }
    };

    return (
        <div className="p-8">
            <div className="mb-8">
                <h1 className="text-3xl font-serif text-navy-900 mb-2">Customer Reviews</h1>
                <p className="text-gray-500">Moderate and manage customer feedback</p>
            </div>

            {loading ? (
                <div className="flex justify-center py-20">
                    <Loader2 className="w-10 h-10 text-navy-900 animate-spin" />
                </div>
            ) : (
                <div className="grid gap-6">
                    {reviews.map((review) => (
                        <div key={review.id} className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col md:flex-row gap-6 items-start">
                            <div className="flex-1">
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="w-10 h-10 rounded-full bg-navy-50 flex items-center justify-center text-navy-900">
                                        <User className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-navy-900">{review.customer_name}</h3>
                                        <div className="flex text-yellow-400">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-current' : 'text-gray-200'}`} />
                                            ))}
                                        </div>
                                    </div>
                                    <span className={`ml-auto px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${review.status === 'Approved' ? 'bg-green-100 text-green-700' :
                                            review.status === 'Pending' ? 'bg-blue-100 text-blue-700' : 'bg-red-100 text-red-700'
                                        }`}>
                                        {review.status}
                                    </span>
                                </div>
                                <p className="text-gray-600 text-sm italic">"{review.comment}"</p>
                                <p className="text-[10px] text-gray-400 mt-4">{new Date(review.created_at).toLocaleDateString()}</p>
                            </div>
                            <div className="flex md:flex-col gap-2 w-full md:w-auto">
                                <button
                                    onClick={() => handleUpdateStatus(review.id, 'Approved')}
                                    className="flex-1 md:w-32 flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-green-50 text-green-700 hover:bg-green-100 transition-colors text-xs font-bold"
                                >
                                    <CheckCircle className="w-4 h-4" /> APPROVE
                                </button>
                                <button
                                    onClick={() => handleUpdateStatus(review.id, 'Hidden')}
                                    className="flex-1 md:w-32 flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-gray-50 text-gray-700 hover:bg-gray-100 transition-colors text-xs font-bold"
                                >
                                    <XCircle className="w-4 h-4" /> HIDE
                                </button>
                                <button
                                    onClick={() => handleDelete(review.id)}
                                    className="flex-1 md:w-32 flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-red-50 text-red-700 hover:bg-red-100 transition-colors text-xs font-bold"
                                >
                                    <Trash2 className="w-4 h-4" /> DELETE
                                </button>
                            </div>
                        </div>
                    ))}
                    {reviews.length === 0 && (
                        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
                            <p className="text-gray-400 font-serif italic">No reviews found yet.</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
