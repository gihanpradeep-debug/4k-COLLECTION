import { motion } from "motion/react";
import { MessageSquare, Mail, MapPin, Phone, Send, CheckCircle2 } from "lucide-react";

const steps = [
  {
    title: "Consultation",
    desc: "Connect with our specialists via WhatsApp or Email. Share your vision, quantity, and deadline.",
    icon: <MessageSquare className="w-6 h-6" />
  },
  {
    title: "Design Approval",
    desc: "Our team creates a digital mockup. We refine the placement, colors, and sizing until it's perfect.",
    icon: <CheckCircle2 className="w-6 h-6" />
  },
  {
    title: "Precision Crafting",
    desc: "Using high-grade textiles and elite printing tech, we manufacture your order in our Colombo facility.",
    icon: <Send className="w-6 h-6" />
  }
];

export default function HowItWorks() {
  return (
    <div className="pt-32 pb-20 px-6 md:px-12 max-w-[1440px] mx-auto">
      {/* Hero Section */}
      <section className="mb-32">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl"
        >
          <span className="text-primary-red font-black uppercase tracking-[0.4em] text-xs mb-4 block">The Blueprint</span>
          <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none mb-8 italic font-headline">
            How We <span className="text-primary-red">Operate</span>
          </h1>
          <p className="text-gray-400 text-xl font-light leading-relaxed">
            From the first thread to the final stitch, we've optimized every second of our manufacturing process to deliver elite quality at kinetic speed.
          </p>
        </motion.div>
      </section>

      {/* Process Steps */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-40">
        {steps.map((step, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
            className="group"
          >
            <div className="w-16 h-16 bg-surface-low border border-white/10 flex items-center justify-center mb-8 group-hover:border-primary-red transition-colors">
              <div className="text-primary-red">{step.icon}</div>
            </div>
            <h3 className="text-2xl font-black uppercase tracking-tight mb-4 font-headline">{step.title}</h3>
            <p className="text-gray-500 font-light leading-relaxed">{step.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* Contact Section */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl font-black uppercase tracking-tighter mb-8 font-headline">Get In <span className="text-primary-red">Touch</span></h2>
          <p className="text-gray-400 mb-12 font-light">Have a specific project in mind? Our specialists are ready to help you scale your brand's identity.</p>
          
          <div className="space-y-8">
            <div className="flex items-center gap-6 group cursor-pointer">
              <div className="w-12 h-12 bg-primary-red flex items-center justify-center rounded-lg group-hover:scale-110 transition-transform">
                <Phone className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Call Us</p>
                <p className="text-lg font-bold">+94 77 123 4567</p>
              </div>
            </div>

            <div className="flex items-center gap-6 group cursor-pointer">
              <div className="w-12 h-12 bg-primary-red flex items-center justify-center rounded-lg group-hover:scale-110 transition-transform">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Email</p>
                <p className="text-lg font-bold">orders@4kcollection.com</p>
              </div>
            </div>

            <div className="flex items-center gap-6 group cursor-pointer">
              <div className="w-12 h-12 bg-primary-red flex items-center justify-center rounded-lg group-hover:scale-110 transition-transform">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Location</p>
                <p className="text-lg font-bold">Colombo 03, Sri Lanka</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-surface-low p-8 md:p-12 border border-white/5 rounded-2xl"
        >
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-gray-500">Full Name</label>
                <input 
                  type="text" 
                  className="w-full bg-bg-dark border border-white/10 px-4 py-4 focus:border-primary-red outline-none transition-colors text-white"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-gray-500">Email Address</label>
                <input 
                  type="email" 
                  className="w-full bg-bg-dark border border-white/10 px-4 py-4 focus:border-primary-red outline-none transition-colors text-white"
                  placeholder="john@example.com"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-gray-500">Subject</label>
              <select className="w-full bg-bg-dark border border-white/10 px-4 py-4 focus:border-primary-red outline-none transition-colors text-white appearance-none">
                <option>Bulk Order Inquiry</option>
                <option>Custom Design Request</option>
                <option>Partnership</option>
                <option>Other</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-gray-500">Message</label>
              <textarea 
                rows={5}
                className="w-full bg-bg-dark border border-white/10 px-4 py-4 focus:border-primary-red outline-none transition-colors text-white resize-none"
                placeholder="Tell us about your project..."
              ></textarea>
            </div>

            <button className="w-full bg-primary-red text-white py-5 font-black uppercase tracking-widest hover:opacity-90 transition-opacity active:scale-[0.98]">
              Send Message
            </button>
          </form>
        </motion.div>
      </section>
    </div>
  );
}
