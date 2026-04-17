import { Instagram, Facebook, Share2 } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0e0e0e] flex flex-col items-center py-16 px-12 w-full text-center border-t border-white/5">
      <div className="text-3xl font-black text-white mb-8 font-headline uppercase italic tracking-tighter">
        4K COLLECTION
      </div>
      
      <div className="flex flex-wrap justify-center gap-8 mb-12">
        <a className="font-sans text-xs font-light uppercase tracking-[0.05em] text-gray-500 hover:text-primary-red transition-colors" href="#">Privacy Policy</a>
        <a className="font-sans text-xs font-light uppercase tracking-[0.05em] text-gray-500 hover:text-primary-red transition-colors" href="#">Terms of Service</a>
        <a className="font-sans text-xs font-light uppercase tracking-[0.05em] text-gray-500 hover:text-primary-red transition-colors" href="#">Shipping Info</a>
        <a className="font-sans text-xs font-light uppercase tracking-[0.05em] text-gray-500 hover:text-primary-red transition-colors" href="#">Contact Us</a>
      </div>
      
      <div className="text-primary-red flex gap-6 mb-8">
        <Facebook className="w-5 h-5 cursor-pointer hover:opacity-70 transition-opacity" />
        <Instagram className="w-5 h-5 cursor-pointer hover:opacity-70 transition-opacity" />
        <Share2 className="w-5 h-5 cursor-pointer hover:opacity-70 transition-opacity" />
      </div>
      
      <p className="font-sans text-xs font-light uppercase tracking-[0.05em] text-gray-500">
        © 2024 4K COLLECTION. ALL RIGHTS RESERVED.
      </p>
    </footer>
  );
}
