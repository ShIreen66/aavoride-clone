import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Features from "@/components/Features";
import TravelSolutions from "@/components/TravelSolutions";
import Steps from "@/components/Steps";
import Drivers from "@/components/Drivers";
import AppPromo from "@/components/AppPromo";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <Features />
      <TravelSolutions />
      <Steps />
      <Drivers />
      <AppPromo />
      <Testimonials />
      <CTA />
      <Footer />
    </>
  );
}