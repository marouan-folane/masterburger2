import { Mic, Mail, Store, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Newsletter() {
  const cards = [
    {
      icon: Mic,
      title: "Burger Culture",
      desc: "Behind the scenes of our kitchen, sourcing local ingredients, and the art of the perfect patty.",
      action: "READ BLOG",
    },
    {
      icon: Mail,
      title: "Join the Club",
      desc: "Get exclusive offers, secret menu items, and birthday treats delivered to your inbox.",
      action: "JOIN FREE",
      highlight: true,
    },
    {
      icon: Store,
      title: "Order Online",
      desc: "Skip the line and order your favorites for pickup or delivery straight to your door.",
      action: "ORDER NOW",
    },
  ];

  return (
    <section className="py-24 px-6 bg-cream-50" id="offers">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <span className="text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase mb-4 block">
          MASTER BURGER COMMUNITY
        </span>
        <h2 className="font-serif text-5xl md:text-6xl text-navy-900 mb-6">
          Join the Movement
        </h2>
        <p className="text-gray-500 max-w-lg mx-auto">
          Join thousands of burger lovers in Marrakech who know where to find the real taste.
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {cards.map((card, idx) => (
          <div
            key={idx}
            className={`p-10 rounded-3xl text-center transition-all duration-300 hover:-translate-y-2 ${
              card.highlight
                ? "bg-white shadow-xl border border-gray-100 scale-105 z-10"
                : "bg-white border border-gray-100 hover:shadow-lg"
            }`}
          >
            <div className="w-12 h-12 mx-auto mb-6 rounded-full bg-cream-50 flex items-center justify-center text-navy-900">
              <card.icon className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-xl font-bold text-navy-900 mb-4">
              {card.title}
            </h3>
            <p className="text-sm text-gray-500 mb-8 leading-relaxed">
              {card.desc}
            </p>
            {card.highlight ? (
              <Button className="w-full bg-navy-900 text-white rounded-full text-xs tracking-widest font-bold py-6">
                {card.action}
              </Button>
            ) : (
              <button className="text-[10px] font-bold tracking-widest text-navy-900 uppercase hover:text-gray-600 flex items-center justify-center mx-auto">
                {card.action} <ArrowRight className="w-3 h-3 ml-2" />
              </button>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
