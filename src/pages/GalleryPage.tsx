import { motion } from "motion/react";
import { MessageSquare, ArrowUpRight, ArrowRight } from "lucide-react";

const galleryItems = [
  {
    id: 1,
    title: "Aero-Knit Performance Tee",
    category: "New Release",
    description: "Engineered with breathable kinetic mesh for maximum ventilation during high-intensity training.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAgStqzB2CXMSzwlGAjc2-WGpvosnLsewvkdI6g0uZiKYBaOFMH-QCF3bq3chkghIVpdIelNPWjJS_K3oUt3HNa2Q89xwLvWJ8TXyG-7L-Q_QODv9LmMieSbTE7udO6XZpQjVTKJ2Nv6jytcYxl_f-Xotw4ZphgDrBXfbBHISk7CIdDp50ckntSuih3D3aqFJIXkuhO-FpzgZHhXG2QSyWqG-8LWfgn6Dkw0x80gHHXXgFceocL9h5xFnceDEZgfcRz70IeJ5luatI",
    span: "md:col-span-8",
    type: "whatsapp"
  },
  {
    id: 2,
    title: "Apex Snapback",
    category: "Limited Edition",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC9bwVeJjlZoWefYMjr6YznWAe2SpckwW3eLkQRbLZPFv_82RSJ3kis9lmysiT026iurulcuKI_GSAYsWUQWjLXyDbg7R7zu4mbtDPN_eVBGjZHiVmovwpUrLTugHS0obDvGOgVkiOmxax1V4lV_-dPu3zs9NWX9XamovyjQcuw0J5bIbxgy2fAwewEPu-HoBLRlQKLNMvxC6snBFiiIt_Is3peu1xfK0KsHXQX2OfU3ofpB3xWW0ZQWgIcZCThedCNhIJvsEfWgGQ",
    span: "md:col-span-4",
    type: "whatsapp",
    showArrow: true
  },
  {
    id: 3,
    title: "Team Sync-Up Series",
    category: "Team Performance",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDIvzqbAcnH8JXkUqgy1ZS7N4_NrmM2IYXrRNmEUuYvL8_Hp9F8Pb8JEly1zJ-2rT0GEEJdUTGLE1fmOGn5WqGt6G22Qd_xRZBUwg03s7UXHChimo-owPzyJq5FHZxMh5ihlZtVf_XMvGNx01JPq_u4Lcl-rrmf6SOC6WSwUWXEvd-n2YLDl7VNfhqeRDIFRXmDVCrOdd7H4K1PoAEVynQIUccMBd09AC4K2zvPSSVaEofh8ceIJUtxpxsn4D46rQ8Iql1x6xj1G18",
    span: "md:col-span-4",
    type: "series"
  },
  {
    id: 4,
    title: "Vortex Cap V2",
    category: "Kinetic V2",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBBTwVnYtUcCMw6vpK9ZrIKOvV28D_LENWamSwzj_cIIcIdMPyKNYyN2H6Rz_TSjhk49VCwZ_oypBZXOge5vrfuNge76vzD1d0QawUJcL-qvUUAvQT0cXSfy0j9i_lREXEWM-v4eBi45Fn_c5ZMpjSHxtkJtlBx238dSp4YKVpKtTKziceOx2t_R_-DaWeIo-thSrR1ecry1FvBqxPQuN_z47AChSleYyBF7S-YdCMu-1kTp0rM4wxrcxN6fX_mCu-3N9WNuxhg07E",
    span: "md:col-span-4",
    type: "whatsapp"
  },
  {
    id: 5,
    title: "Carbon Core Tee",
    category: "Performance Tech",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCtGEzgRKOzBZTkqkrBmG0VZ7Qv3tQkLVMIWNbcAlwHyv07Z18rWKeuAyIIQ8iMFJpP0e2M977SoPKpRWRgTImMGLcCmjWIfZTD8Rfo3EcuW4ndxMWc5QEY318Y_pBtfLEMtJU5MSsblApdTZeep5n7ft8SVTleCV2LwFnx3Vx2sPdwMEV50XT1tjFAo9eQGIdzY6zu7O4ecq7l05iD3FXH2M-TpDSuA15eSlMTLTZRwod9twAVz59DgRxlwq6ZhrvNByEXvhLrPEA",
    span: "md:col-span-4",
    type: "whatsapp"
  },
  {
    id: 6,
    title: "Kinetic Pack 01",
    category: "Utility Gear",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAgjC7TQBWPr9XSNzGmDwQof0oj1D4ttqx6hbCwNRqHv8aM-T_dgYw6bOANPm_XuQqUJgyvb5qZqD1zG9FqsnYzsE0XbwrMUjXDEOzrpRZIqtjisZn6mFZNWoXOcmdxSkwPWSiYn1WggJ2deiFozZG0cOtEofj_-ZVB5ayakVfD2v_jAnmfBJYhV1jUxQ3X7Ynor6fdtphLZH4k74p7Fj5N4CoHeYDVF4hDPOfJeFGxnMVyk6adJIa4NyO9mUt1nYKAwEwxst6wP20",
    span: "md:col-span-4",
    type: "whatsapp"
  }
];

export default function GalleryPage() {
  return (
    <div className="pt-32 pb-20 px-6 md:px-12 max-w-[1440px] mx-auto">
      {/* Header */}
      <header className="mb-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: 48 }}
              className="h-0.5 bg-primary-red mb-6"
            ></motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none mb-6 italic font-headline"
            >
              The Visual <span className="text-primary-red">Vault</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-gray-400 text-lg font-light leading-relaxed max-w-lg"
            >
              Engineered for speed, tailored for supremacy. Explore our latest drop of high-performance custom gear.
            </motion.p>
          </div>
          
          <div className="flex flex-col items-start md:items-end gap-2">
            <span className="text-[10px] tracking-[0.2em] text-primary-red font-black uppercase">Filter by Category</span>
            <div className="flex gap-4 font-headline text-sm uppercase font-bold tracking-widest">
              <button className="text-white border-b-2 border-primary-red pb-1">All</button>
              <button className="text-white/40 hover:text-white transition-colors pb-1">Performance Tees</button>
              <button className="text-white/40 hover:text-white transition-colors pb-1">Elite Caps</button>
            </div>
          </div>
        </div>
      </header>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {galleryItems.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`${item.span} group relative overflow-hidden bg-surface-low aspect-[16/9] md:aspect-auto border border-white/5 hover:border-primary-red/50 transition-colors`}
          >
            <img 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100 opacity-60" 
              src={item.img} 
              alt={item.title}
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
            
            <div className="absolute bottom-8 left-8 right-8 flex flex-col gap-4">
              <span className={`${item.category === 'New Release' ? 'bg-primary-red text-white' : 'text-primary-red'} text-[10px] px-3 py-1 uppercase tracking-[0.2em] font-bold self-start`}>
                {item.category}
              </span>
              <h3 className="text-2xl md:text-4xl font-black italic tracking-tighter text-white uppercase font-headline">
                {item.title}
              </h3>
              
              <div className="flex justify-between items-end">
                {item.description && (
                  <p className="text-gray-400 text-sm font-light max-w-sm hidden md:block">
                    {item.description}
                  </p>
                )}
                
                {item.type === 'whatsapp' ? (
                  <button className="bg-primary-red text-white px-6 py-2 md:px-8 md:py-3 font-bold uppercase tracking-widest text-xs flex items-center gap-2 active:scale-95 transition-transform">
                    <MessageSquare className="w-4 h-4" />
                    WhatsApp
                  </button>
                ) : (
                  <button className="bg-primary-red text-white px-6 py-2 md:px-8 md:py-3 font-bold uppercase tracking-widest text-xs flex items-center gap-2 active:scale-95 transition-transform">
                    <ArrowRight className="w-4 h-4" />
                    View Series
                  </button>
                )}
              </div>
            </div>

            {item.showArrow && (
              <div className="absolute top-6 right-6">
                <div className="w-10 h-10 border border-white/20 flex items-center justify-center group-hover:bg-primary-red group-hover:border-primary-red transition-all">
                  <ArrowUpRight className="w-5 h-5 text-white" />
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Bottom Banner */}
      <section className="mt-32 w-full relative min-h-[500px] flex items-center overflow-hidden border-t border-b border-white/10 group">
        <img 
          className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:scale-105 transition-transform duration-[2000ms]" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCE7ZHVdaItCZ7Wo0T8SLcEfPIrpIGs1B65GC1_NLQ2m7WyC5nkmYgOZJbELV5vfRlTmwJb_DLwEJKn8FkYYNUVqq7x320oaKVKhu6uNiuexChfX3Q5l2rrVly60hceD8CYqzSAB7kYW76PiE8wS8ktL8EMNpLM-_MtmYHlBvDQPIxbzsWVvOwfCdYb7-ZEKuejWtVuLVyj4ytxXlfroipM4NIG0RfFSRFDFX2XtYDeDVyXOwrgwH2VLylQQFm-QzsXlSGP-E99rbI" 
          alt="Banner"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent"></div>
        <div className="relative z-10 px-8 md:px-20 w-full">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <span className="text-primary-red text-sm font-black tracking-[0.4em] uppercase">Precision Engineering</span>
              <h2 className="text-5xl md:text-8xl font-black tracking-tighter italic text-white uppercase leading-none max-w-4xl font-headline">
                Crafted for <br/>Peak <span className="text-primary-red">Velocity</span>
              </h2>
            </div>
            <div className="h-1 w-32 bg-primary-red"></div>
            <p className="text-gray-400 text-lg md:text-xl font-light max-w-xl">
              From elite textiles to aerodynamic silhouettes, our custom engine delivers unparalleled performance for those who demand more.
            </p>
            <button className="bg-white text-black px-12 py-5 font-black uppercase tracking-[0.2em] text-sm hover:bg-primary-red hover:text-white transition-all active:scale-95 self-start shadow-[0_0_30px_rgba(227,27,35,0.2)]">
              Start Your Custom Order
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
