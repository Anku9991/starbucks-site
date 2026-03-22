import { motion } from "motion/react";
import { Button } from "./ui/button";

export function BrandStory() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex-1 relative"
          >
            <div className="aspect-square rounded-full overflow-hidden relative z-10 max-w-[500px] mx-auto">
              <img 
                src="https://images.unsplash.com/photo-1611162458324-aae1eb4129a4?auto=format&fit=crop&q=80&w=1000" 
                alt="Coffee beans" 
                className="w-full h-full object-cover"
              />
            </div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3 }}
              className="absolute -bottom-10 -right-10 w-48 h-48 rounded-full overflow-hidden border-8 border-white z-20 hidden md:block"
            >
              <img 
                src="https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=500" 
                alt="Latte art" 
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex-1 max-w-xl"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-sb-dark mb-6">
              Ethically sourced. <br/>Expertly roasted.
            </h2>
            <p className="text-lg font-body text-sb-dark/80 mb-6 leading-relaxed">
              We're committed to buying 100% ethically sourced coffee in partnership with Conservation International. Every cup you drink helps support farmers and their communities.
            </p>
            <div className="grid grid-cols-2 gap-8 mb-10">
              <div>
                <h4 className="text-4xl font-display font-bold text-sb-green mb-2">99%</h4>
                <p className="text-sm font-bold text-sb-dark uppercase tracking-wider">Ethically Sourced</p>
              </div>
              <div>
                <h4 className="text-4xl font-display font-bold text-sb-green mb-2">400k+</h4>
                <p className="text-sm font-bold text-sb-dark uppercase tracking-wider">Farmers Supported</p>
              </div>
            </div>
            <Button variant="outline" className="border-sb-dark text-sb-dark hover:bg-sb-dark hover:text-white transition-colors font-bold px-8">
              Learn More
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
