import Header from '@/components/Header';
import AnimatedBackground from '@/components/ui/AnimatedBackground';
import Hero from '@/components/ui/Hero';
import AboutUs from '@/components/AboutUs';
import Features from '@/components/Features';
import HowWeWork from '@/components/HowWeWork';
import Results from '@/components/Results';
import Portfolio from '@/components/Portfolio';
import Services from '@/components/Services';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <AnimatedBackground variant="primary" className="min-h-screen">
        <Header />
        <main className="pt-20">
          {/* Hero Section */}
          <Hero />
        </main>
      </AnimatedBackground>
      
      {/* About Us Section */}
      <AboutUs />

      {/* Results Section */}
      <Results />

      {/* How We Work Section */}
      <HowWeWork />

      {/* Features Section */}
      <Features />

      {/* Portfolio Section */}
      <Portfolio />

      {/* Services Section */}
      <Services />
      
      <Footer />
    </>
  );
}
