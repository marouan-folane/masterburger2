"use client";
export const dynamic = "force-dynamic";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Send } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API call
        setTimeout(() => {
            alert(`Thank you, ${formData.name}! Your message has been sent.`);
            setFormData({ name: "", email: "", message: "" });
            setIsSubmitting(false);
        }, 1000);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className="min-h-screen bg-cream-50 font-sans text-navy-900">
            <Navbar />

            <main className="pt-32 pb-24 px-6">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Left: Content */}
                    <div>
                        <span className="text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase mb-4 block">
                            GET IN TOUCH
                        </span>
                        <h1 className="font-serif text-5xl md:text-6xl text-navy-900 mb-8 leading-tight">
                            Have a Question? <br /> Let's Chat.
                        </h1>
                        <p className="text-gray-500 mb-10 leading-relaxed max-w-md">
                            Whether you want to book a table, ask about allergies, or just say hello, we'd love to hear from you.
                        </p>

                        <div className="space-y-8">
                            <div>
                                <h4 className="font-bold text-navy-900 mb-2">Location</h4>
                                <p className="text-gray-500 text-sm">Badii 2 N1 magasin A13<br />Amerchich, Marrakech</p>
                            </div>
                            <div>
                                <h4 className="font-bold text-navy-900 mb-2">Hours</h4>
                                <p className="text-gray-500 text-sm">Daily: 11:00 AM - 3:00 AM</p>
                            </div>
                            <div>
                                <h4 className="font-bold text-navy-900 mb-2">Contact</h4>
                                <p className="text-gray-500 text-sm">+212 600-000000<br />hello@masterburger.ma</p>
                            </div>
                        </div>
                    </div>

                    {/* Right: Form */}
                    <div className="bg-white p-8 md:p-12 rounded-3xl border border-gray-100 shadow-xl">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label htmlFor="name" className="block text-xs font-bold tracking-widest text-gray-400 uppercase mb-2">
                                    Your Name
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full p-4 rounded-xl border border-gray-200 bg-cream-50 focus:border-navy-900 focus:ring-0 text-sm text-navy-900 outline-none transition-colors"
                                    placeholder="John Doe"
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-xs font-bold tracking-widest text-gray-400 uppercase mb-2">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full p-4 rounded-xl border border-gray-200 bg-cream-50 focus:border-navy-900 focus:ring-0 text-sm text-navy-900 outline-none transition-colors"
                                    placeholder="john@example.com"
                                />
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-xs font-bold tracking-widest text-gray-400 uppercase mb-2">
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    required
                                    rows={4}
                                    value={formData.message}
                                    onChange={handleChange}
                                    className="w-full p-4 rounded-xl border border-gray-200 bg-cream-50 focus:border-navy-900 focus:ring-0 text-sm text-navy-900 outline-none resize-none transition-colors"
                                    placeholder="How can we help you?"
                                />
                            </div>

                            <Button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full bg-navy-900 text-white rounded-full py-6 text-xs tracking-widest font-bold hover:bg-navy-800 flex items-center justify-center"
                            >
                                {isSubmitting ? "SENDING..." : (
                                    <>
                                        SEND MESSAGE <Send className="w-3 h-3 ml-2" />
                                    </>
                                )}
                            </Button>
                        </form>
                    </div>

                </div>
            </main>

            <Footer />
        </div>
    );
}
