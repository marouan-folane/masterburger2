"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, User, Loader2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AdminLoginPage() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const router = useRouter();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const res = await fetch('/api/admin/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            });

            const data = await res.json();

            if (res.ok) {
                router.push('/admin');
            } else {
                setError(data.error || "Login failed");
            }
        } catch (err) {
            setError("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-cream-50 flex items-center justify-center p-6 relative overflow-hidden font-sans">
            {/* Background elements */}
            <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] bg-navy-900/5 rounded-full blur-[120px]" />
            <div className="absolute bottom-[-10%] left-[-5%] w-[40%] h-[40%] bg-navy-900/5 rounded-full blur-[120px]" />

            <div className="w-full max-w-md relative">
                <div className="text-center mb-10 animate-in fade-in slide-in-from-top duration-500">
                    <h1 className="text-5xl font-serif text-navy-900 italic mb-2 tracking-tight">Master Admin</h1>
                    <p className="text-gray-400 font-bold tracking-[0.2em] text-[10px] uppercase">Secure Access Control</p>
                </div>

                <div className="bg-white rounded-[40px] p-8 md:p-12 border border-gray-100 shadow-2xl animate-in fade-in fill-mode-both duration-700 delay-200">
                    <form onSubmit={handleLogin} className="space-y-8">
                        {error && (
                            <div className="bg-red-50 border border-red-100 text-red-600 p-4 rounded-2xl text-xs font-bold text-center animate-shake">
                                {error}
                            </div>
                        )}

                        <div className="space-y-6">
                            <div className="relative group">
                                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-1 mb-2 block">
                                    Operator ID
                                </label>
                                <div className="absolute left-5 top-[42px] text-gray-400 group-focus-within:text-navy-900 transition-colors">
                                    <User className="w-4 h-4" />
                                </div>
                                <input
                                    type="text"
                                    required
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-12 py-4 text-navy-900 text-sm focus:outline-none focus:ring-2 focus:ring-navy-900/10 focus:bg-white focus:border-navy-900/20 transition-all placeholder:text-gray-300"
                                    placeholder="Username"
                                />
                            </div>

                            <div className="relative group">
                                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-1 mb-2 block">
                                    Access Key
                                </label>
                                <div className="absolute left-5 top-[42px] text-gray-400 group-focus-within:text-navy-900 transition-colors">
                                    <Lock className="w-4 h-4" />
                                </div>
                                <input
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-12 py-4 text-navy-900 text-sm focus:outline-none focus:ring-2 focus:ring-navy-900/10 focus:bg-white focus:border-navy-900/20 transition-all placeholder:text-gray-300"
                                    placeholder="••••••••••••"
                                />
                            </div>
                        </div>

                        <Button
                            type="submit"
                            disabled={loading}
                            className="w-full h-14 bg-navy-900 text-white hover:bg-navy-800 rounded-2xl font-bold tracking-widest text-[10px] flex items-center justify-center gap-3 group transition-all shadow-xl shadow-navy-900/20"
                        >
                            {loading ? (
                                <Loader2 className="w-5 h-5 animate-spin" />
                            ) : (
                                <>
                                    AUTHORIZE ACCESS
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </Button>
                    </form>
                </div>

                <div className="mt-12 text-center text-gray-300 text-[10px] font-bold tracking-[0.3em] uppercase">
                    &copy; 2026 Master Burger Security • Marrakech
                </div>
            </div>
        </div>
    );
}
