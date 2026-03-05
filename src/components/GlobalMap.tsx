"use client";

import { MapPin, Navigation, Clock, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const locations = [
  {
    id: "amerchich",
    name: "AMERCHICH",
    address: "Av. Al Assil, Marrakech 40000",
    hours: "11:00 AM - 3:00 AM",
    phone: "+212 524 30 10 10",
    coords: { top: "50%", left: "50%" }
  }
];

export function GlobalMap() {
  const [activeLocation, setActiveLocation] = useState(locations[0]);

  return (
    <section className="py-32 px-6 bg-navy-900 text-white overflow-hidden relative" id="locations">
      {/* Abstract Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_70%)]" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-500 rounded-full blur-[128px] opacity-20" />
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500 rounded-full blur-[128px] opacity-20" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

          {/* Left Column: List & Details */}
          <div className="lg:col-span-5 space-y-12">
            <div>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="text-orange-500 font-bold tracking-widest text-xs uppercase mb-4 block"
              >
                Visit Us
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="font-serif text-5xl md:text-6xl leading-tight mb-6"
              >
                Find Your <br /> <span className="italic text-white/50">Nearest Spot</span>
              </motion.h2>
            </div>

            <div className="space-y-2">
              {locations.map((loc) => (
                <div
                  key={loc.id}
                  onClick={() => setActiveLocation(loc)}
                  className={`group cursor-pointer p-6 rounded-2xl transition-all duration-300 border border-transparent ${activeLocation.id === loc.id
                    ? "bg-white/10 border-white/10 backdrop-blur-sm"
                    : "hover:bg-white/5"
                    }`}
                >
                  <div className="flex justify-between items-center">
                    <span className={`text-sm font-bold tracking-widest uppercase ${activeLocation.id === loc.id ? "text-white" : "text-white/40 group-hover:text-white"}`}>
                      {loc.name}
                    </span>
                    <ArrowRight className={`w-4 h-4 transition-all ${activeLocation.id === loc.id ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0"}`} />
                  </div>

                  <AnimatePresence>
                    {activeLocation.id === loc.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0, marginTop: 0 }}
                        animate={{ height: "auto", opacity: 1, marginTop: 16 }}
                        exit={{ height: 0, opacity: 0, marginTop: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="space-y-3 text-sm text-gray-300">
                          <div className="flex items-center gap-3">
                            <MapPin className="w-4 h-4 text-orange-500" />
                            {loc.address}
                          </div>
                          <div className="flex items-center gap-3">
                            <Clock className="w-4 h-4 text-orange-500" />
                            {loc.hours}
                          </div>
                          <div className="flex items-center gap-3">
                            <Phone className="w-4 h-4 text-orange-500" />
                            {loc.phone}
                          </div>
                          <Button className="w-full mt-4 bg-white text-navy-900 hover:bg-gray-100 font-bold tracking-widest text-xs h-10 rounded-lg">
                            GET DIRECTIONS
                          </Button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Real Google Map Integration */}
          <div className="lg:col-span-7 relative h-[600px] bg-navy-800/50 rounded-[3rem] border border-white/5 overflow-hidden backdrop-blur-sm shadow-2xl group">
            <iframe
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'grayscale(1) invert(0.92) contrast(1.2) brightness(0.9)' }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps/embed/v1/place?key=REPLACE_WITH_KEY_OR_USE_FREE_EMBED&q=Master+Burger+Amerchich+Marrakech"
            ></iframe>

            {/* Fallback for Free Embed (Direct URL style) */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3395.774577541618!2d-7.9942!3d31.6601!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDM5JzM2LjQiTiA3wrA1OSczOS4xIlc!5e0!3m2!1sen!2sma!4v1710000000000!5m2!1sen!2sma"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'grayscale(1) invert(0.92) contrast(1.2) brightness(0.9)' }}
              allowFullScreen={true}
              loading="lazy"
              className="absolute inset-0"
            ></iframe>

            {/* Premium Overlay Branding */}
            <div className="absolute inset-0 pointer-events-none border-[20px] border-navy-900/10 rounded-[3rem]" />

            <div className="absolute top-6 right-6 bg-navy-900/80 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
              <span className="text-[10px] font-bold tracking-widest uppercase">Live Location</span>
            </div>

            {/* Location Card Overlay (Mobile/Tablet) */}
            <div className="absolute bottom-6 left-6 right-6 lg:hidden pointer-events-auto">
              <div className="bg-white/10 backdrop-blur-md border border-white/10 p-4 rounded-xl">
                <h3 className="font-bold text-white mb-1">{activeLocation.name}</h3>
                <p className="text-xs text-gray-300 mb-3">{activeLocation.address}</p>
                <Button size="sm" className="w-full bg-white text-navy-900 hover:bg-gray-100 text-xs font-bold">
                  <Navigation className="w-3 h-3 mr-2" /> NAVIGATE
                </Button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

function ArrowRight({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}
