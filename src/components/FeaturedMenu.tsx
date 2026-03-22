import { motion } from "motion/react";
import { featuredDrinks } from "@/src/data/home";
import { Plus } from "lucide-react";

export function FeaturedMenu() {
  return (
    <section className="py-24 bg-sb-cream">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex justify-between items-end mb-12"
        >
          <div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-sb-dark mb-2">
              Handcrafted for you
            </h2>
            <p className="text-sb-dark/70 font-body">Our seasonal favorites and classic staples.</p>
          </div>
        </motion.div>

        <div className="flex overflow-x-auto pb-12 -mx-6 px-6 gap-6 snap-x snap-mandatory hide-scrollbar">
          {featuredDrinks.map((drink, index) => (
            <motion.div 
              key={drink.id}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="min-w-[280px] md:min-w-[320px] snap-start group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-2xl aspect-[3/4] mb-6 bg-white shadow-sm">
                <img 
                  src={drink.image} 
                  alt={drink.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <button className="absolute bottom-4 right-4 w-12 h-12 bg-sb-green text-white rounded-full flex items-center justify-center shadow-lg hover:bg-sb-dark transition-colors transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 duration-300" aria-label={`Add ${drink.name} to cart`}>
                  <Plus size={24} />
                </button>
              </div>
              <h3 className="text-xl font-bold font-body text-sb-dark mb-2 group-hover:text-sb-green transition-colors">
                {drink.name}
              </h3>
              <p className="text-sm text-sb-dark/70 font-body line-clamp-2">
                {drink.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
