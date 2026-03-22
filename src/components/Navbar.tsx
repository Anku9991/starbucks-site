import { motion } from "motion/react";
import { Button } from "./ui/button";
import { MapPin, Menu } from "lucide-react";

export function Navbar() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white shadow-sm h-20">
      <div className="container mx-auto px-6 h-full flex items-center justify-between">
        <div className="flex items-center gap-8">
          <a href="#" className="flex items-center gap-2">
            <div className="w-12 h-12 bg-sb-green rounded-full flex items-center justify-center text-white font-display font-bold text-xl">
              S
            </div>
          </a>
          
          <nav className="hidden md:flex items-center gap-6">
            <a href="#" className="text-sm font-bold text-sb-dark hover:text-sb-green tracking-widest uppercase transition-colors">Menu</a>
            <a href="#" className="text-sm font-bold text-sb-dark hover:text-sb-green tracking-widest uppercase transition-colors">Rewards</a>
            <a href="#" className="text-sm font-bold text-sb-dark hover:text-sb-green tracking-widest uppercase transition-colors">Gift Cards</a>
          </nav>
        </div>
        
        <div className="flex items-center gap-6">
          <a href="#" className="hidden lg:flex items-center gap-2 text-sm font-bold text-sb-dark hover:text-sb-green transition-colors">
            <MapPin size={20} />
            Find a store
          </a>
          
          <div className="hidden md:flex items-center gap-4">
            <Button variant="outline" className="border-sb-dark text-sb-dark font-bold">Sign in</Button>
            <Button className="bg-black text-white hover:bg-black/80 font-bold">Join now</Button>
          </div>
          
          <button className="md:hidden text-sb-dark">
            <Menu size={28} />
          </button>
        </div>
      </div>
    </header>
  );
}
