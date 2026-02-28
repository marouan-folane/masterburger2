import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function Hero() {
  return (
    <section className="pt-32 pb-12 px-4 md:px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 h-auto lg:h-[600px]">
        {/* Main Hero Card */}
        <div className="lg:col-span-8 relative group overflow-hidden rounded-3xl">
          <img
            src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=2000&auto=format&fit=crop"
            alt="Juicy Burger"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          
          <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full">
            <div className="flex items-center space-x-3 mb-4">
              <Badge className="bg-white/90 text-navy-900 hover:bg-white">BEST SELLER</Badge>
              <span className="text-white/80 text-xs tracking-wider uppercase">PREPARED FRESH</span>
            </div>
            <h1 className="font-serif text-5xl md:text-7xl text-white mb-6 leading-[0.9]">
              Discover the <br />
              <span className="italic">True Taste</span>
            </h1>
            <p className="text-white/80 max-w-md text-sm md:text-base mb-8">
              Fresh burgers prepared to order. Experience the best burger in Marrakech, served daily until 3 AM.
            </p>
          </div>

          <button className="absolute bottom-8 right-8 w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white hover:text-navy-900 transition-all duration-300">
            <ArrowUpRight className="w-5 h-5" />
          </button>
        </div>

        {/* Side Cards */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* Top Side Card */}
          <div className="flex-1 relative group overflow-hidden rounded-3xl min-h-[280px]">
            <img
              src="https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=1000&auto=format&fit=crop"
              alt="Fries"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
            <div className="absolute top-6 left-6">
              <span className="text-xs font-bold tracking-widest uppercase text-navy-900/60 mb-1 block">SIDES</span>
              <h3 className="font-serif text-2xl text-navy-900">Crispy Golden Fries</h3>
            </div>
            <div className="absolute bottom-6 left-6 flex items-center space-x-3">
              <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1583394293214-28ded15ee548?q=80&w=200&auto=format&fit=crop" alt="Chef" />
              </div>
              <div className="text-xs">
                <p className="font-bold text-navy-900">Master Chef</p>
                <p className="text-navy-900/60">Perfectly Seasoned</p>
              </div>
            </div>
          </div>

          {/* Bottom Side Card */}
          <div className="flex-1 relative group overflow-hidden rounded-3xl min-h-[280px]">
            <img
              src="https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1000&auto=format&fit=crop"
              alt="Burger Deal"
              className="absolute inset-0 w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105 group-hover:grayscale-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
              <div>
                <h3 className="font-serif text-2xl text-white mb-1">Late Night Cravings?</h3>
                <div className="flex items-center text-white/80 text-xs font-medium tracking-wide group-hover:text-white cursor-pointer">
                  OPEN UNTIL 3AM <ArrowUpRight className="w-3 h-3 ml-1" />
                </div>
              </div>
              <Badge className="bg-black/80 text-white border-0 backdrop-blur-sm">Marrakech</Badge>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
