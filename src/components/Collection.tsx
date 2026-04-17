import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Collection() {
  return (
    <section className="py-32 px-6 md:px-12 bg-[#131313]">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4 font-headline">The Collection</h2>
            <div className="h-2 w-32 bg-primary-red"></div>
          </motion.div>
          <p className="text-gray-500 uppercase tracking-widest font-bold text-sm max-w-xs text-right">Precision manufacturing for every occasion</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-auto md:h-[900px]">
          {/* T-Shirts */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-8 group relative overflow-hidden bg-surface-high rounded-lg cursor-pointer"
          >
            <img 
              className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbxwis_jxVx-X4Ppf0Hfi5GbYRubzyNygPEdOWWlQqDX-O2WH8LFYaNV1CJBN4b6TYAP7mQnPir2kpF_w58NxvCLOxCKvIVxG8Qsn_fSEgpCh2fu4tehc-7duHXsfv-VCyGyCY3GR3KdhEfjWup6ueiaQYMm8lJqEyX3y9x5kBJ1xfSqaZU6pPaBK96Y1H4XVwtfasvdyGRw65WmKFJKEFzhU2di1uCU14qSKFteQikhDb64nA3hZh-o3KRnIwA8KFP6qcWWdw0EQ" 
              alt="T-Shirts"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent p-12 flex flex-col justify-end">
              <h3 className="text-4xl font-black uppercase tracking-tighter mb-2 font-headline">Custom T-Shirts</h3>
              <p className="text-gray-400 mb-6 max-w-sm">Premium 100% cotton blanks with high-definition DTF and Screen printing options.</p>
              <Link to="/how-it-works">
              <button className="w-fit bg-white text-black px-8 py-3 font-bold uppercase text-sm rounded-lg flex items-center gap-2 hover:bg-primary-red hover:text-white transition-colors">
                Order Now <ArrowRight className="w-4 h-4" />
              </button>
              </Link>
            </div>
          </motion.div>

          {/* Caps */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="md:col-span-4 group relative overflow-hidden bg-surface-high rounded-lg cursor-pointer"
          >
            <img 
              className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBd6tOuswutRsIX0uddWqXXvr_Ple2Tv0kfsGFB-UorhkBBLrfBNiqWh1aJBQSoZgg_ijAYycNo-2voAzGKMgWSPA24EUFOG2fI8ZjgrdvPkQ2oNcnGlj0JvPdAcfjV0I3YC5NhMrWKAT-Py60MbYv-tSfZU8UN9JodbTpLkWrgdCAWeIU7vY4MNB5Zt3ndY7arIz2RiEI8_-93B331aHVy4RVKuQauUDsEtU9jyathi9-fS4uCjcrFn7LGFgDgvB9bnR6Er-CcHHc" 
              alt="Caps"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent p-12 flex flex-col justify-end">
              <h3 className="text-4xl font-black uppercase tracking-tighter mb-2 font-headline">Custom Caps</h3>
              <p className="text-gray-400 mb-6">Truckers, Snapbacks, and Dad hats with 3D embroidery.</p>
               <Link to="/how-it-works">
               <button className="w-fit bg-white text-black px-8 py-3 font-bold uppercase text-sm rounded-lg flex items-center gap-2 hover:bg-primary-red hover:text-white transition-colors">
                Order Now <ArrowRight className="w-4 h-4" />
              </button>
              </Link>
            </div>
          </motion.div>

          {/* Bulk Orders */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="md:col-span-5 group relative overflow-hidden bg-surface-high rounded-lg cursor-pointer"
          >
            <img 
              className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAp_aAqDHk1tNlI3vm9ny1wJqSk71h8rEb5vl0LVL_Vdw-OetMrf8YB8aA7Lv2W6EMs546zyRSQRkVb5WhK9jK319uo6KfW6NuZSVr-GWhDXb-K00igDVlVRFAfaFUxKq4lZi-COr8lbLAMlwCh-tTu0VoHoU9BtLmysd5fG3PNINd8fP5EUH2DoDuYF2MfK5RP3YHDiBn4dhQiDQK7PTj7mxrYabI5Z_eZzQP6SA7X3t3ilXowd6J3SlHGl6JJ4uYdE9kQt0t2hVk" 
              alt="Bulk"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent p-12 flex flex-col justify-end">
              <h3 className="text-4xl font-black uppercase tracking-tighter mb-2 font-headline">Bulk Orders</h3>
              <p className="text-gray-400 mb-6">Scale your vision. Special pricing for quantities over 50 units.</p>
               <Link to="/how-it-works">
               <button className="w-fit bg-white text-black px-8 py-3 font-bold uppercase text-sm rounded-lg flex items-center gap-2 hover:bg-primary-red hover:text-white transition-colors">
                Inquire Bulk Rates <ArrowRight className="w-4 h-4" />
              </button>
              </Link>
            </div>
          </motion.div>

          {/* Business Branding */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="md:col-span-7 group relative overflow-hidden bg-surface-high rounded-lg cursor-pointer"
          >
            <img 
              className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKpdV--n1L0hfLO5uypmymzwqRrhBqLMyxzT8EENUNLrqn4ErkLmrRAZTOmG5ksH1nPz6YsDDwg48Sa6UTlm4pvzDjhBFzdiE_1fnhOjuj_eglqB3lzHU6K7z43EZBK4jI0bWO4UjDQHwSYvTZKEPp-Faqbqzuee21SvBHfN_BGS2yNBhpubyf2nDASWj2imp2ZdJmy_3jSlfOAVzG8qS0Krga3PxGMxAPbH35gLrOVHqk3yNvKU2ehyBlQvc2kXJX2bbB4Vj26mo" 
              alt="Business"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent p-12 flex flex-col justify-end">
              <h3 className="text-4xl font-black uppercase tracking-tighter mb-2 font-headline">Business Branding</h3>
              <p className="text-gray-400 mb-6 max-w-md">Corporate uniforms and promotional gear that command respect and professional identity.</p>
              <Link to="/how-it-works">
              <button className="w-fit bg-white text-black px-8 py-3 font-bold uppercase text-sm rounded-lg flex items-center gap-2 hover:bg-primary-red hover:text-white transition-colors">
                Partner With Us <ArrowRight className="w-4 h-4" />
              </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
