import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export function Testimonials() {
  return (
    <section className="py-24 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        {/* Left: Floating Card */}
        <div className="relative order-2 lg:order-1">
          <div className="absolute inset-0 bg-cream-100 rounded-full blur-3xl opacity-50 transform -translate-x-10 translate-y-10" />
          <div className="relative bg-white p-10 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-gray-100 max-w-md mx-auto lg:mx-0">
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-12 h-12 rounded-full overflow-hidden relative">
                <Image
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop"
                  alt="Sarah Amrani"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div>
                <h4 className="font-serif text-lg font-bold text-navy-900">Sarah Amrani</h4>
                <p className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">LOCAL GUIDE</p>
              </div>
            </div>
            <p className="font-serif text-xl italic text-gray-600 mb-6 leading-relaxed">
              "Hands down the best burger in Marrakech! The crispy chicken is to die for, and they stay open so late. My go-to spot."
            </p>
            <div className="flex text-yellow-400 space-x-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="w-3 h-3 fill-current" />
              ))}
            </div>
          </div>
        </div>

        {/* Right: Content */}
        <div className="order-1 lg:order-2">
          <span className="text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase mb-4 block">
            REVIEWS
          </span>
          <h2 className="font-serif text-5xl md:text-6xl text-navy-900 mb-8 leading-tight">
            Loved by <br /> Locals & Tourists
          </h2>
          <p className="text-gray-500 mb-10 leading-relaxed max-w-md">
            Join thousands of satisfied customers who have made Master Burger their favorite spot for premium fast food in Marrakech.
          </p>

          <div className="flex items-center space-x-12">
            <div>
              <span className="block font-serif text-4xl font-bold text-navy-900">4.8</span>
              <div className="flex text-yellow-400 space-x-0.5 my-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-2 h-2 fill-current" />
                ))}
              </div>
              <span className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">GOOGLE RATING</span>
            </div>
            <div>
              <span className="block font-serif text-4xl font-bold text-navy-900">5k+</span>
              <span className="block text-xs text-green-600 font-medium mb-1">Orders this month</span>
              <span className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">HAPPY CUSTOMERS</span>
            </div>
          </div>

          <div className="mt-10">
            <Button className="bg-navy-900 text-white rounded-full px-8 py-6 text-xs tracking-widest font-bold">
              READ MORE REVIEWS
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
