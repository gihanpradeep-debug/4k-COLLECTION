import { motion } from "motion/react";
import { Link } from "react-router-dom";

const projects = [
  {
    title: "Alpha Tech Hoodies",
    category: "3D Embroidery & Premium Fleece",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCK_LDWd2nzGdlbO1EgxlSnH_maXo8GXtkqX-PwQUPvcvebCb5dvMa400FYq9oKPekH5gy0O1yQ8V80vVcehB--DxN_GjYTxIsij2vZZFqsaMDCFepBqk0W5ymDWqyiMAOucS4al1Uq-Ff_ujnZ3UpLYW93CHopsWxiKGTaHyneOlJm8LUTaPrGEih0o68oinSd4B31p7Hf9jE6QRggwD_QL8BDZ_wjLqC-ezKi9Hdl1Ttuw4BBZdgWIrNdfOWfb8-Yk6WY1WkeIok",
    span: "md:col-span-2 md:row-span-2"
  },
  {
    title: "Colombo Esports United",
    category: "Sublimation Printing",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAp_aAqDHk1tNlI3vm9ny1wJqSk71h8rEb5vl0LVL_Vdw-OetMrf8YB8aA7Lv2W6EMs546zyRSQRkVb5WhK9jK319uo6KfW6NuZSVr-GWhDXb-K00igDVlVRFAfaFUxKq4lZi-COr8lbLAMlwCh-tTu0VoHoU9BtLmysd5fG3PNINd8fP5EUH2DoDuYF2MfK5RP3YHDiBn4dhQiDQK7PTj7mxrYabI5Z_eZzQP6SA7X3t3ilXowd6J3SlHGl6JJ4uYdE9kQt0t2hVk",
    span: "md:col-span-2"
  },
  {
    title: "Apex Gym Wear",
    category: "Heat Press Vinyl",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBd6tOuswutRsIX0uddWqXXvr_Ple2Tv0kfsGFB-UorhkBBLrfBNiqWh1aJBQSoZgg_ijAYycNo-2voAzGKMgWSPA24EUFOG2fI8ZjgrdvPkQ2oNcnGlj0JvPdAcfjV0I3YC5NhMrWKAT-Py60MbYv-tSfZU8UN9JodbTpLkWrgdCAWeIU7vY4MNB5Zt3ndY7arIz2RiEI8_-93B331aHVy4RVKuQauUDsEtU9jyathi9-fS4uCjcrFn7LGFgDgvB9bnR6Er-CcHHc",
    span: "md:col-span-1"
  },
  {
    title: "NovaTech Corporate",
    category: "Silk Screen Print",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDKpdV--n1L0hfLO5uypmymzwqRrhBqLMyxzT8EENUNLrqn4ErkLmrRAZTOmG5ksH1nPz6YsDDwg48Sa6UTlm4pvzDjhBFzdiE_1fnhOjuj_eglqB3lzHU6K7z43EZBK4jI0bWO4UjDQHwSYvTZKEPp-Faqbqzuee21SvBHfN_BGS2yNBhpubyf2nDASWj2imp2ZdJmy_3jSlfOAVzG8qS0Krga3PxGMxAPbH35gLrOVHqk3yNvKU2ehyBlQvc2kXJX2bbB4Vj26mo",
    span: "md:col-span-1"
  }
];

export default function FeaturedWork() {
  return (
    <section className="py-32 bg-[#131313] overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col mb-20">
          <span className="text-primary-red font-black uppercase tracking-[0.3em] text-xs mb-4">Portfolio</span>
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter italic font-headline">Featured Work</h2>
          <div className="h-1 w-24 bg-primary-red mt-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-auto md:h-[800px]">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`${project.span} group relative overflow-hidden rounded-lg bg-surface-high`}
            >
              <img 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                src={project.img} 
                alt={project.title}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-center p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <h4 className="text-2xl font-black uppercase tracking-tighter text-white font-headline">{project.title}</h4>
                  <p className="text-primary-red font-bold uppercase text-xs mt-2 tracking-widest">{project.category}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 flex justify-center">
         <Link to="/gallery">
         <button className ="border-b-2 border-primary-red text-white px-8 py-4 font-black uppercase tracking-widest hover:bg-primary-red transition-all duration-300">
            Explore Full Portfolio
          </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
