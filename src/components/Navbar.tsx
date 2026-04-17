import { motion } from "motion/react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "circOut" }}
      className="fixed top-0 w-full z-50 bg-[#131313]/70 backdrop-blur-md flex justify-between items-center px-6 md:px-12 py-6"
    >
      <Link to="/" className="text-2xl font-black italic text-white tracking-tighter uppercase font-headline">
        4K COLLECTION
      </Link>
      <div className="hidden md:flex gap-10 items-center">
        <Link 
          to="/" 
          className={`font-sans font-bold uppercase tracking-tighter transition-all duration-300 ${location.pathname === '/' ? 'text-primary-red border-b-2 border-primary-red pb-1' : 'text-white hover:text-primary-red'}`}
        >
          Home
        </Link>
        <Link 
          to="/gallery" 
          className={`font-sans font-bold uppercase tracking-tighter transition-all duration-300 ${location.pathname === '/gallery' ? 'text-primary-red border-b-2 border-primary-red pb-1' : 'text-white hover:text-primary-red'}`}
        >
          Gallery
        </Link>
        <Link 
          to="/how-it-works" 
          className={`font-sans font-bold uppercase tracking-tighter transition-all duration-300 ${location.pathname === '/how-it-works' ? 'text-primary-red border-b-2 border-primary-red pb-1' : 'text-white hover:text-primary-red'}`}
        >
          How it Works
        </Link>
      </div>
      <button className="bg-primary-red text-white px-6 py-2 font-bold uppercase tracking-tighter rounded-lg hover:opacity-80 transition-opacity active:scale-95">
        WhatsApp
      </button>
    </motion.nav>
  );
}
