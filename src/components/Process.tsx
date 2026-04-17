import { motion } from "motion/react";
import { FileUp, Settings, Truck } from "lucide-react";

const steps = [
  {
    icon: <FileUp className="w-10 h-10 text-white" />,
    title: "1. Send Design",
    description: "Upload your logo or artwork via WhatsApp. Our design team will verify the quality."
  },
  {
    icon: <Settings className="w-10 h-10 text-white" />,
    title: "2. We Customize",
    description: "Using precision machinery, we print or embroider your gear with surgical accuracy."
  },
  {
    icon: <Truck className="w-10 h-10 text-white" />,
    title: "3. Delivery",
    description: "Fast island-wide shipping. Your custom apparel arrives at your doorstep, ready to wear."
  }
];

export default function Process() {
  return (
    <section className="py-32 bg-[#0e0e0e] border-y border-white/5">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-24">
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6 italic text-stroke font-headline">The Process</h2>
          <p className="text-gray-400 uppercase tracking-[0.3em] font-bold text-xs">From Concept to Reality in 72 Hours</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 relative">
          <div className="hidden md:block absolute top-12 left-0 w-full h-[2px] bg-white/5 z-0"></div>
          
          {steps.map((step, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative z-10 flex flex-col items-center text-center"
            >
              <div className="w-24 h-24 bg-primary-red flex items-center justify-center rounded-lg border-2 border-primary-red shadow-[0_0_30px_rgba(227,27,35,0.2)] mb-8">
                {step.icon}
              </div>
              <h4 className="text-2xl font-black uppercase mb-4 tracking-tight font-headline">{step.title}</h4>
              <p className="text-gray-400 max-w-xs">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
