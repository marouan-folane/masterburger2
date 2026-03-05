import { Instagram, Twitter, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-white pt-24 pb-12 px-6 border-t border-gray-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-24">
          <div className="md:col-span-1">
            <h3 className="font-serif text-xl font-bold text-navy-900 mb-6">Master Burger</h3>
            <p className="text-xs text-gray-500 leading-relaxed max-w-xs">
              Discover the true taste of the burger. Fresh ingredients, prepared to order.
              <br /><br />
              Badii 2 N1 magasin A13<br />
              Amerchich, Marrakech
            </p>
          </div>
          
          <div>
            <h4 className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-6">MENU</h4>
            <ul className="space-y-4 text-xs font-medium text-gray-600">
              {["Beef Burgers", "Chicken Burgers", "Sides & Fries", "Drinks"].map(item => (
                <li key={item}><a href="#" className="hover:text-navy-900 transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-6">INFO</h4>
            <ul className="space-y-4 text-xs font-medium text-gray-600">
              {["Our Story", "Locations", "Contact Us", "Halal Certification"].map(item => (
                <li key={item}><a href="#" className="hover:text-navy-900 transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-6">SOCIAL</h4>
            <ul className="space-y-4 text-xs font-medium text-gray-600">
              <li className="flex items-center space-x-2">
                <Instagram className="w-3 h-3" /> <a href="#" className="hover:text-navy-900 transition-colors">Instagram</a>
              </li>
              <li className="flex items-center space-x-2">
                <Twitter className="w-3 h-3" /> <a href="#" className="hover:text-navy-900 transition-colors">TikTok</a>
              </li>
              <li className="flex items-center space-x-2">
                <Facebook className="w-3 h-3" /> <a href="#" className="hover:text-navy-900 transition-colors">Facebook</a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-end border-t border-gray-100 pt-8">
          <p className="text-[10px] text-gray-400 uppercase tracking-widest">
            © 2024 Master Burger Marrakech
          </p>
          <div className="flex space-x-6 text-[10px] text-gray-400 uppercase tracking-widest mt-4 md:mt-0">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Sitemap</a>
          </div>
        </div>
      </div>
      
      {/* Watermark */}
      <div className="absolute bottom-0 left-0 right-0 flex justify-center pointer-events-none select-none overflow-hidden">
        <h1 className="font-serif text-[15vw] leading-none text-gray-50 opacity-50 tracking-tighter translate-y-[20%]">
          BURGER
        </h1>
      </div>
    </footer>
  );
}
