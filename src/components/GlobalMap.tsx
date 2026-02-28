import { MapPin, Navigation, Clock, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const locations = [
  {
    id: "amerchich",
    name: "AMERCHICH",
    address: "Av. Al Assil, Marrakech 40000",
    hours: "11:00 AM - 3:00 AM",
    phone: "+212 524 30 10 10",
    coords: { top: "30%", left: "25%" }
  },
  {
    id: "gueliz",
    name: "GUELIZ",
    address: "Bd Mohamed V, Marrakech 40000",
    hours: "11:00 AM - 3:00 AM",
    phone: "+212 524 40 20 20",
    coords: { top: "45%", left: "40%" }
  },
  {
    id: "hivernage",
    name: "HIVERNAGE",
    address: "Av. Echouhada, Marrakech 40000",
    hours: "11:00 AM - 4:00 AM",
    phone: "+212 524 50 30 30",
    coords: { top: "55%", left: "35%" }
  },
  {
    id: "medina",
    name: "MEDINA",
    address: "Place Jemaa el-Fna, Marrakech 40000",
    hours: "10:00 AM - 2:00 AM",
    phone: "+212 524 60 40 40",
    coords: { top: "40%", left: "55%" }
  },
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
                Find Your <br/> <span className="italic text-white/50">Nearest Spot</span>
              </motion.h2>
            </div>

            <div className="space-y-2">
              {locations.map((loc) => (
                <div
                  key={loc.id}
                  onClick={() => setActiveLocation(loc)}
                  className={`group cursor-pointer p-6 rounded-2xl transition-all duration-300 border border-transparent ${
                    activeLocation.id === loc.id 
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

          {/* Right Column: Creative Map Visualization */}
          <div className="lg:col-span-7 relative h-[600px] bg-navy-800/50 rounded-[3rem] border border-white/5 overflow-hidden backdrop-blur-sm shadow-2xl">
            {/* Map Background Pattern */}
            <div className="absolute inset-0 opacity-30 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]" />
            
            {/* Stylized Map Lines (Abstract Roads) */}
            <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M0,50 Q25,40 50,50 T100,50" fill="none" stroke="white" strokeWidth="0.5" />
              <path d="M50,0 Q40,25 50,50 T50,100" fill="none" stroke="white" strokeWidth="0.5" />
              <circle cx="50" cy="50" r="30" fill="none" stroke="white" strokeWidth="0.2" strokeDasharray="4 4" />
            </svg>

            {/* Location Pins */}
            {locations.map((loc) => (
              <motion.div
                key={loc.id}
                className="absolute cursor-pointer"
                style={{ top: loc.coords.top, left: loc.coords.left }}
                onClick={() => setActiveLocation(loc)}
                animate={{ scale: activeLocation.id === loc.id ? 1.2 : 1 }}
              >
                <div className="relative">
                  {activeLocation.id === loc.id && (
                    <div className="absolute -inset-4 bg-orange-500/20 rounded-full animate-ping" />
                  )}
                  <div className={`w-4 h-4 rounded-full border-2 transition-colors ${
                    activeLocation.id === loc.id 
                      ? "bg-orange-500 border-white shadow-[0_0_20px_rgba(249,115,22,0.5)]" 
                      : "bg-navy-900 border-white/50 hover:bg-white hover:border-white"
                  }`} />
                  
                  {/* Label */}
                  <div className={`absolute left-6 top-1/2 -translate-y-1/2 whitespace-nowrap transition-all duration-300 ${
                    activeLocation.id === loc.id 
                      ? "opacity-100 translate-x-0" 
                      : "opacity-0 -translate-x-2"
                  }`}>
                    <div className="bg-white text-navy-900 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase shadow-lg">
                      {loc.name}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Active Location Card Overlay (Mobile/Tablet) */}
            <div className="absolute bottom-6 left-6 right-6 lg:hidden">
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
