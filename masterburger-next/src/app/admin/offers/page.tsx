"use client";

import { useState, useEffect } from "react";
import { Plus, Search, Edit2, Trash2, Check, X, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AdminOffersPage() {
    const [offers, setOffers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingOffer, setEditingOffer] = useState<any>(null);

    const loadOffers = async () => {
        try {
            const res = await fetch('/api/admin/offers');
            const data = await res.json();
            setOffers(data.map((o: any) => ({
                ...o,
                items: typeof o.items === 'string' ? JSON.parse(o.items) : o.items
            })));
        } catch (err) {
            console.error("Failed to load offers", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { loadOffers(); }, []);

    const handleDelete = async (id: number) => {
        if (!confirm("Are you sure?")) return;
        try {
            await fetch(`/api/admin/offers/${id}`, { method: 'DELETE' });
            loadOffers();
        } catch (err) { console.error(err); }
    };

    const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const offerData = {
            title: formData.get('title'),
            subtitle: formData.get('subtitle'),
            price: formData.get('price'),
            original_price: formData.get('original_price'),
            items: (formData.get('items') as string).split(',').map(i => i.trim()),
            image_url: formData.get('image_url'),
            color: formData.get('color'),
            accent: formData.get('accent'),
            bg: formData.get('bg'),
            is_active: formData.get('is_active') === 'true'
        };

        const method = editingOffer ? 'PUT' : 'POST';
        const url = editingOffer ? `/api/admin/offers/${editingOffer.id}` : '/api/admin/offers';

        try {
            await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(offerData)
            });
            setIsModalOpen(false);
            setEditingOffer(null);
            loadOffers();
        } catch (err) { console.error(err); }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold">Offer Management</h1>
                    <p className="text-gray-500 text-sm">Create and manage your special deals</p>
                </div>
                <Button onClick={() => { setEditingOffer(null); setIsModalOpen(true); }} className="bg-navy-900 text-white rounded-xl gap-2">
                    <Plus className="w-4 h-4" /> New Offer
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {offers.map(offer => (
                    <div key={offer.id} className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start mb-4">
                            <div className={`w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center text-orange-500`}>
                                <Flame className="w-6 h-6" />
                            </div>
                            <div className="flex gap-2">
                                <button onClick={() => { setEditingOffer(offer); setIsModalOpen(true); }} className="p-2 hover:bg-gray-50 rounded-lg text-blue-500">
                                    <Edit2 className="w-4 h-4" />
                                </button>
                                <button onClick={() => handleDelete(offer.id)} className="p-2 hover:bg-gray-50 rounded-lg text-red-500">
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                        <h3 className="font-bold text-lg mb-1">{offer.title}</h3>
                        <p className="text-sm text-gray-500 mb-4">{offer.subtitle}</p>
                        <div className="flex items-center gap-2 mb-4">
                            <span className="text-2xl font-bold">{offer.price} DH</span>
                            <span className="text-sm line-through text-gray-400">{offer.original_price} DH</span>
                        </div>
                        <div className="space-y-2">
                            {offer.items.map((item: string, i: number) => (
                                <div key={i} className="flex items-center gap-2 text-xs text-gray-600">
                                    <Check className="w-3 h-3 text-green-500" /> {item}
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-6">
                    <div className="bg-white rounded-[2rem] w-full max-w-lg p-8 animate-in fade-in zoom-in duration-300">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold">{editingOffer ? 'Edit Offer' : 'New Offer'}</h2>
                            <button onClick={() => setIsModalOpen(false)}><X className="w-6 h-6" /></button>
                        </div>
                        <form onSubmit={handleSave} className="grid grid-cols-2 gap-4">
                            <div className="col-span-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 block">Offer Title</label>
                                <input name="title" defaultValue={editingOffer?.title} required className="w-full bg-gray-50 border-gray-100 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-navy-900/5 transition-all" />
                            </div>
                            <div className="col-span-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 block">Subtitle</label>
                                <input name="subtitle" defaultValue={editingOffer?.subtitle} className="w-full bg-gray-50 border-gray-100 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-navy-900/5 transition-all" />
                            </div>
                            <div>
                                <label className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 block">Price (DH)</label>
                                <input name="price" type="number" defaultValue={editingOffer?.price} required className="w-full bg-gray-50 border-gray-100 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-navy-900/5 transition-all" />
                            </div>
                            <div>
                                <label className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 block">Original Price</label>
                                <input name="original_price" type="number" defaultValue={editingOffer?.original_price} className="w-full bg-gray-50 border-gray-100 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-navy-900/5 transition-all" />
                            </div>
                            <div className="col-span-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 block">Items (comma separated)</label>
                                <input name="items" defaultValue={editingOffer?.items?.join(', ')} required className="w-full bg-gray-50 border-gray-100 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-navy-900/5 transition-all" placeholder="Item 1, Item 2..." />
                            </div>
                            <div className="col-span-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 block">Image URL</label>
                                <input name="image_url" defaultValue={editingOffer?.image_url} required className="w-full bg-gray-50 border-gray-100 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-navy-900/5 transition-all" />
                            </div>
                            <div className="hidden">
                                <input name="color" defaultValue={editingOffer?.color || 'from-orange-400 to-red-500'} />
                                <input name="accent" defaultValue={editingOffer?.accent || 'text-orange-500'} />
                                <input name="bg" defaultValue={editingOffer?.bg || 'bg-orange-50'} />
                                <input name="is_active" defaultValue="true" />
                            </div>
                            <Button type="submit" className="col-span-2 bg-navy-900 text-white rounded-xl py-4 font-bold tracking-widest mt-4">
                                SAVE OFFER
                            </Button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
