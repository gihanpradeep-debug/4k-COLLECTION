import Hero from "../components/Hero";
import Collection from "../components/Collection";
import Process from "../components/Process";
import Gallery from "../components/Gallery";
import FeaturedWork from "../components/FeaturedWork";
import Testimonials from "../components/Testimonials";
import CTA from "../components/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Collection />
      <Process />
      <Gallery />
      <FeaturedWork />
      <Testimonials />
      <CTA />
    </>
  );
}
