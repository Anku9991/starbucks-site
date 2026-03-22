import { motion } from "motion/react";
import { Button } from "./ui/button";
import { MapPin, Search, Clock, ArrowRight } from "lucide-react";
import { stores } from "@/src/data/home";

export function LocalStores() {
  return (
    <section className="py-24 bg-sb-cream">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1 lg:max-w-md"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-sb-dark mb-6">
              Find your store
            </h2>
            
            <div className="relative mb-8">
              <input 
                type="text" 
                placeholder="Enter zip code or city" 
                className="w-full h-14 pl-12 pr-4 rounded-full border border-gray-300 focus:outline-none focus:border-sb-green focus:ring-1 focus:ring-sb-green bg-white text-sb-dark font-body"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <Button className="absolute right-1 top-1 bottom-1 h-12 rounded-full px-6">
                Search
              </Button>
            </div>
            
            <div className="space-y-4">
              {stores.map((store, index) => (
                <motion.div 
                  key={store.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-sb-dark text-lg group-hover:text-sb-green transition-colors">{store.name}</h3>
                    <span className="text-sm font-bold text-sb-dark/50">{store.distance}</span>
                  </div>
                  <div className="flex items-start gap-2 text-sb-dark/70 text-sm mb-2">
                    <MapPin size={16} className="mt-0.5 shrink-0" />
                    <p>{store.address}</p>
                  </div>
                  <div className="flex items-center gap-2 text-sb-green text-sm font-medium">
                    <Clock size={16} />
                    <p>{store.status}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <Button variant="ghost" className="mt-6 w-full flex items-center justify-center gap-2 text-sb-green hover:text-sb-dark">
              View all stores <ArrowRight size={16} />
            </Button>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-[2] h-[500px] lg:h-auto rounded-3xl overflow-hidden bg-gray-200 relative"
          >
            {/* Map Placeholder */}
            <img 
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1600" 
              alt="Map view" 
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-lg text-center">
                <MapPin size={32} className="text-sb-green mx-auto mb-2" />
                <p className="font-bold text-sb-dark">Interactive Map</p>
                <p className="text-sm text-sb-dark/70">Available in production</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
