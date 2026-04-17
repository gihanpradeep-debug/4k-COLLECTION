import { motion } from "motion/react";

const images = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBP9irxaqEaBbjx7YlXfReDnyRrzyt3yeVpSxhb4mSbGrQppxHSbWJItyqtJTldEhmsddwLRA9BrIIgeT-1RAkHrCt9qHOZoggJHoqyb6bxzgsGA3ZabD1URdIXkCyoSHgigUhbW8yTu2uJrqbVk7iW27KApFzez-wqLmtG6pU__FxEbub8nl2w-MHkOMwKs47auZooA0BAQQY6aSot9Tlv05wa_f7SDgRl20agzgVkweYFNHys-ev6P9ScwmVjutlANJ8O7dVr0dg",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuC0oCU9G8pVH8CemLiAVmxndbTCDL3WUD3kOwJyMiTxMd-ZARZs6azh9bHQDLkH8QXcfOgBvixd-R5qaAhjO6M1TpL9QLZVMY_iQ4Wjpk3Zbac0kso1aDglBuERrFekJ1ZAU9FKGJOm15zvv2-fMdsisNa7Ok2KK7YfLiFYQlPPW-NBl2bCFEEiyUrpKAIRveun8y-pxOfB2PGZYuVMcW9bXykiu1CRorscwNyPgv5qy8pY4yXXVZRCUU4DT4MfNfc_7DzGLIkG2k4",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAbiA6wC64ZEiGQ49reT4OfFeXKUpbTYqTzN-NRzYZk871SJFPumxo4FRlPKw_5sG-fW3OWTgM0_Y87tu71pS7tp4yzy9BWmam9cJSnjHWrR-Z6lybBaU0sX1K9ZeZZ4Ze_Ks7aVROgKPgeX9M2NFN0e9MbnFm2mhlvnnUdh070EZPPbTz3zZcjmYwTyQacRqI-2vrL3YHdSmPtnUp_0uVkkGrjxAyHiYGRdN3pBaPU9px73XQs8MJdge_YPM3z_J22AmzY0XEW9wo",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDbbbsgl4OhZlZX9eGQkX4Ay4EADl5j_IshwaGUYzCvAlLV1DGr3sGBTbnhtWlGfTAFP6BsUoRcupgyf6_tsQkkbpqmIEBTA_thIeYrYc3gfdfLsi3-xJlyVcHUa6CWxUXdJw-w7gGe48OH4fHGNJuNkNwFeLL2Fh06-ZBsIBvXytNf5l7H28V0RMDepbK79yrP1KoXB7UUEx82gyoU6trAGbxbeihxGsyEzTG28lh8aX5aMjRFtrWv8MoMcvQfUVglQn4gxks0dWM"
];

export default function Gallery() {
  return (
    <section className="py-32">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex items-center justify-between mb-16">
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter italic font-headline">Gallery</h2>
          <div className="flex-grow mx-12 h-px bg-white/10"></div>
          <button className="text-primary-red uppercase font-black tracking-widest text-sm hover:translate-x-2 transition-transform">Follow @4kcollection</button>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((img, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="aspect-square overflow-hidden group rounded-lg"
            >
              <img 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-500" 
                src={img} 
                alt={`Gallery ${index}`}
                referrerPolicy="no-referrer"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
