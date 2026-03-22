import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Star } from "lucide-react";

export function RewardsStrip() {
  return (
    <section className="bg-[#D4E9E2] py-16 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1 max-w-xl"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-sb-dark mb-4">
              Starbucks® Rewards
            </h2>
            <p className="text-lg font-body text-sb-dark mb-8">
              Join today to earn free food and drinks, get free refills, and pay and order with your phone.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button className="bg-sb-dark text-white hover:bg-black font-bold px-8">
                Join Now
              </Button>
              <Button variant="outline" className="border-sb-dark text-sb-dark hover:bg-sb-dark/5 font-bold px-8">
                Sign In
              </Button>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex-1 w-full max-w-md bg-white p-8 rounded-3xl shadow-xl"
          >
            <div className="flex justify-between items-end mb-4">
              <div className="flex items-center gap-2">
                <Star className="text-sb-gold fill-sb-gold" size={32} />
                <span className="text-4xl font-bold font-display text-sb-dark">0</span>
              </div>
              <span className="text-sm font-bold text-sb-dark/60 uppercase tracking-wider">Green Level</span>
            </div>
            
            <div className="w-full bg-gray-100 h-2 rounded-full mb-4 overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: "15%" }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.5 }}
                className="bg-sb-gold h-full rounded-full"
              />
            </div>
            
            <p className="text-sm text-sb-dark/70 font-body text-center">
              Earn 25 Stars to unlock your first reward.
            </p>
          </motion.div>
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-96 h-96 bg-sb-green/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/4 w-64 h-64 bg-sb-gold/10 rounded-full blur-3xl pointer-events-none" />
    </section>
  );
}
