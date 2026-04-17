import { motion } from "motion/react";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Arjun Ratnayake",
    role: "Founder, NovaTech",
    text: "The print quality for our tech startup's hoodies was exceptional. Kinetic Precision is now our go-to partner for all merch."
  },
  {
    name: "Sarah M.",
    role: "Fitness Coach",
    text: "Fastest delivery I've experienced in Colombo. Caps were exactly how I designed them. 5 stars for the precision."
  },
  {
    name: "David Fernando",
    role: "Manager, The Grill",
    text: "Affordable but feels premium. We ordered bulk uniforms for our restaurant and they look sharp after many washes."
  }
];

export default function Testimonials() {
  return (
    <section className="py-32 bg-[#1b1b1b]">
      <div className="container mx-auto px-6 md:px-12">
        <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-16 font-headline">Community Feedback</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-surface-high p-10 border-l-4 border-primary-red"
            >
              <div className="flex gap-1 text-primary-red mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-white italic mb-8 leading-relaxed">"{t.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white/10 rounded-full"></div>
                <div>
                  <p className="font-black uppercase text-xs">{t.name}</p>
                  <p className="text-gray-500 text-[10px] uppercase">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
