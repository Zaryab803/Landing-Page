import Navbar from "../components/landing/Navbar";
import Hero from "../components/landing/Hero";
import WhatWeDo from "../components/landing/WhatWeDo";
import Industries from "../components/landing/Industries";
import Services from "../components/landing/Services";
import WhyChooseUs from "../components/landing/WhyChooseUs";
import Process from "../components/landing/Process";
import FAQ from "../components/landing/FAQ";
import Contact from "../components/landing/Contact";
import Footer from "../components/landing/Footer";
function LandingPage() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <WhatWeDo />
        <Industries />
        <Services />
        <WhyChooseUs />
        <Process />
        <FAQ />
        <Contact />
        <Footer />
      </main>
    </>
  );
}

export default LandingPage;