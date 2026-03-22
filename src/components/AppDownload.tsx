import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Smartphone, QrCode, Star } from "lucide-react";

export function AppDownload() {
  return (
    <section className="bg-sb-dark py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-16">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-1 max-w-xl text-white"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
              The best of Starbucks, <br/>in your pocket.
            </h2>
            <p className="text-lg font-body text-white/80 mb-10">
              Order ahead, pay with your phone, and earn Stars for free treats. The Starbucks app makes every visit more rewarding.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
              <div className="flex gap-4">
                <Button className="bg-white text-sb-dark hover:bg-white/90 font-bold h-14 px-6 rounded-xl flex items-center gap-2">
                  <Smartphone size={24} />
                  <div className="text-left">
                    <div className="text-[10px] uppercase tracking-wider opacity-70">Download on the</div>
                    <div className="text-sm leading-none">App Store</div>
                  </div>
                </Button>
                <Button className="bg-white text-sb-dark hover:bg-white/90 font-bold h-14 px-6 rounded-xl flex items-center gap-2">
                  <Smartphone size={24} />
                  <div className="text-left">
                    <div className="text-[10px] uppercase tracking-wider opacity-70">Get it on</div>
                    <div className="text-sm leading-none">Google Play</div>
                  </div>
                </Button>
              </div>
              
              <div className="hidden lg:flex items-center gap-4 border-l border-white/20 pl-6">
                <div className="bg-white p-2 rounded-lg">
                  <QrCode size={48} className="text-sb-dark" />
                </div>
                <p className="text-sm text-white/70 max-w-[120px]">
                  Scan to download the app
                </p>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
            className="flex-1 relative w-full max-w-[300px] md:max-w-md mx-auto"
          >
            {/* Phone Mockup Placeholder */}
            <div className="relative mx-auto w-full max-w-[280px] aspect-[9/19] bg-black rounded-[3rem] border-[8px] border-gray-800 shadow-2xl overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-6 bg-black z-20 rounded-b-3xl w-1/2 mx-auto" />
              <img 
                src="https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?auto=format&fit=crop&q=80&w=600&h=1200" 
                alt="App screenshot" 
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-sb-dark/80 via-transparent to-transparent" />
              
              <div className="absolute bottom-8 inset-x-6 bg-white rounded-2xl p-4 shadow-lg">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-sb-green rounded-full flex items-center justify-center">
                    <Star className="text-white fill-white" size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-sb-dark">150 Stars</p>
                    <p className="text-[10px] text-sb-dark/60">Free drink available!</p>
                  </div>
                </div>
                <Button className="w-full h-8 text-xs bg-sb-dark text-white hover:bg-black">Redeem Now</Button>
              </div>
            </div>
            
            {/* Decorative blobs */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] aspect-square bg-sb-green/20 rounded-full blur-3xl -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
