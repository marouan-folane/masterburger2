import { Star } from "lucide-react";

export function Marquee() {
  const items = [
    "PREMIUM BURGERS",
    "FRESH INGREDIENTS",
    "HALAL",
    "OPEN LATE",
    "MARRAKECH",
    "PREMIUM BURGERS",
    "FRESH INGREDIENTS",
    "HALAL",
  ];

  return (
    <div className="py-8 overflow-hidden bg-cream-50 border-y border-navy-900/5">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...items, ...items, ...items].map((item, i) => (
          <div key={i} className="flex items-center mx-8">
            <Star className="w-3 h-3 text-gray-400 mr-8 fill-current" />
            <span className="text-xs font-bold tracking-[0.2em] text-gray-500 uppercase">
              {item}
            </span>
          </div>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
      `}</style>
    </div>
  );
}
