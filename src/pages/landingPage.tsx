import Navbar from "../Landing/Navbar";
import Hero from "../Landing/Hero";
import WhatWeDo from "../Landing/WhatWeDo";
import Industries from "../Landing/Industries";
import Services from "../Landing/Services";
import WhyChooseUs from "../Landing/WhyChooseUs";
import Process from "../Landing/Process";
import FAQ from "../Landing/FAQ";
import Contact from "../Landing/Contact";
import Footer from "../Landing/Footer";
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