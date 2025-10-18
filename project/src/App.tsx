import Navigation from './components/Navigation';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import Services from './components/Services';
import BeforeAfter from './components/BeforeAfter';
import WhyChooseUs from './components/WhyChooseUs';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-black">
      <Navigation />
      <Hero />

      <div className="section-separator-gold my-0" />
      <div className="py-2 bg-gradient-to-b from-black via-zinc-950 to-black" />
      <HowItWorks />

      <div className="section-separator-gold my-0" />
      <div className="py-2 bg-gradient-to-b from-black via-[#0b0b0b] to-black" />
      <Services />

      <div className="section-separator-gold my-0" />
      <BeforeAfter />

      <div className="section-separator-gold my-0" />
      <div className="py-2 bg-gradient-to-b from-black via-zinc-950 to-black" />
      <WhyChooseUs />

      <div className="section-separator-gold my-0" />
      <div className="py-2 bg-gradient-to-b from-black via-[#0b0b0b] to-black" />
      <Pricing />

      <div className="section-separator-gold my-0" />
      <Testimonials />

      <div className="section-separator-gold my-0" />
      <div className="py-2 bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950" />
      <FAQ />

      <div className="section-separator-gold my-0" />
      <Footer />
    </div>
  );
}

export default App;
