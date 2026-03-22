import { motion } from "motion/react";
import { Button } from "./ui/button";

export function Hero() {
  return (
    <section className="relative w-full h-[85vh] min-h-[600px] overflow-hidden bg-sb-dark flex items-center">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=2000" 
          alt="Coffee pouring" 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-sb-dark/90 to-transparent" />
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl text-white"
        >
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6">
            A new year, <br/>a new brew.
          </h1>
          <p className="text-lg md:text-xl font-body mb-8 text-white/90 max-w-md">
            Discover our new winter menu featuring the Pistachio Cream Cold Brew and Hazelnut Oatmilk Shaken Espresso.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="bg-white text-sb-dark hover:bg-white/90 font-bold px-8">
              Order Now
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 font-bold px-8">
              View Menu
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
