import { motion } from "motion/react";
import { Send } from "lucide-react";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-[#131313] via-[#131313]/80 to-transparent z-10"></div>
        <motion.img 
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.4 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="w-full h-full object-cover" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCK_LDWd2nzGdlbO1EgxlSnH_maXo8GXtkqX-PwQUPvcvebCb5dvMa400FYq9oKPekH5gy0O1yQ8V80vVcehB--DxN_GjYTxIsij2vZZFqsaMDCFepBqk0W5ymDWqyiMAOucS4al1Uq-Ff_ujnZ3UpLYW93CHopsWxiKGTaHyneOlJm8LUTaPrGEih0o68oinSd4B31p7Hf9jE6QRggwD_QL8BDZ_wjLqC-ezKi9Hdl1Ttuw4BBZdgWIrNdfOWfb8-Yk6WY1WkeIok" 
          alt="Workshop"
          referrerPolicy="no-referrer"
        />
      </div>
      
      <div className="container mx-auto px-6 md:px-12 z-20 relative">
        <div className="max-w-4xl">
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="inline-block bg-primary-red text-white px-4 py-1 text-xs font-black uppercase tracking-[0.2em] mb-6 rounded-sm"
          >
            Premium Apparel Sri Lanka
          </motion.span>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-6xl md:text-9xl font-black uppercase tracking-tighter leading-[0.85] mb-8 font-headline"
          >
            The Best <span className="text-primary-red">Customizable</span> <br/>
            T-Shirts & Caps
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-lg md:text-2xl text-gray-400 max-w-2xl mb-12 font-light leading-relaxed"
          >
            Precision-engineered apparel for brands, teams, and individuals. Crafted with high-grade fabrics and elite print technology in the heart of Colombo.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex flex-col sm:flex-row gap-6"
          >
            <button className="bg-primary-red text-white px-10 py-5 font-black uppercase tracking-widest flex items-center justify-center gap-3 rounded-lg hover:opacity-90 transition-all group active:scale-95">
              Order via WhatsApp
              <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <Link to="/gallery">
  <button className="border-2 border-white/20 text-white px-10 py-5 font-black uppercase tracking-widest rounded-lg hover:bg-white hover:text-black transition-all active:scale-95">
    View Designs
  </button>
</Link>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-12 hidden md:block"
      >
        <div className="flex flex-col items-center gap-4">
          <span className="rotate-90 text-[10px] uppercase tracking-[0.4em] font-bold text-gray-500">Scroll</span>
          <div className="w-[1px] h-20 bg-gradient-to-b from-primary-red to-transparent"></div>
        </div>
      </motion.div>
    </section>
  );
}
