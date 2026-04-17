import { motion } from "motion/react";
import { MessageSquare, Phone } from "lucide-react";

export default function CTA() {
  return (
    <section className="py-40 relative overflow-hidden bg-primary-red">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <h2 className="text-[300px] font-black uppercase tracking-tighter leading-none -rotate-12 translate-y-20 select-none">KINETIC</h2>
      </div>
      
      <div className="container mx-auto px-6 md:px-12 text-center relative z-10">
        <motion.h2 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-8 text-white font-headline"
        >
          Start Your Custom Order Now
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-white/80 text-xl md:text-2xl mb-12 max-w-2xl mx-auto font-light"
        >
          Join the ranks of elite brands wearing Kinetic Precision. Fast, high-quality, and unmistakably premium.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row justify-center gap-6"
        >
          <button className="bg-white text-black px-12 py-6 font-black uppercase tracking-widest text-lg flex items-center justify-center gap-4 rounded-lg hover:scale-105 transition-transform active:scale-95">
            <MessageSquare className="w-6 h-6" />
            WhatsApp Now
          </button>
          <button className="bg-black text-white px-12 py-6 font-black uppercase tracking-widest text-lg flex items-center justify-center gap-4 rounded-lg hover:scale-105 transition-transform active:scale-95">
            <Phone className="w-6 h-6" />
            Call Specialist
          </button>
        </motion.div>
      </div>
    </section>
  );
}
