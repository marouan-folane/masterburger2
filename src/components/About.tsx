import { Button } from "@/components/ui/button";
import Image from "next/image";

export function About() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="order-2 lg:order-1">
          <div className="w-12 h-12 mb-8 text-gray-300">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
            </svg>
          </div>
          <h2 className="font-serif text-5xl md:text-6xl text-navy-900 mb-6 leading-tight">
            The Real Taste, <br />
            <span className="italic text-gray-400">Mastered</span>.
          </h2>
          <p className="text-gray-600 mb-6 leading-relaxed max-w-md">
            Located in the heart of Marrakech, Master Burger was born from a simple obsession: creating the perfect burger using only the freshest local ingredients.
          </p>
          <p className="text-gray-600 mb-8 leading-relaxed max-w-md">
            From our house-ground beef to our secret sauce, every element is crafted to deliver an unforgettable flavor explosion. Open late for your cravings.
          </p>
          <div className="flex space-x-4">
            <Button className="bg-navy-900 text-white rounded-full px-8 py-6 text-xs tracking-widest font-bold">
              VIEW MENU
            </Button>
            <Button variant="outline" className="rounded-full px-8 py-6 text-xs tracking-widest font-bold border-gray-200">
              OUR STORY
            </Button>
          </div>

          <div className="mt-12 flex space-x-12">
            <div>
              <span className="block font-serif text-3xl font-bold text-navy-900">15+</span>
              <span className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">Burger Varieties</span>
            </div>
            <div>
              <span className="block font-serif text-3xl font-bold text-navy-900">3AM</span>
              <span className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">Open Until</span>
            </div>
          </div>
        </div>

        <div className="order-1 lg:order-2 relative">
          <div className="aspect-[4/5] rounded-3xl overflow-hidden relative">
            <Image
              src="https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1000&auto=format&fit=crop"
              alt="Master Burger Chef"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute bottom-8 right-8 bg-white/90 backdrop-blur-md rounded-full px-6 py-2 flex items-center space-x-2 shadow-lg">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs font-bold tracking-widest uppercase text-navy-900">Grilling Now</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
