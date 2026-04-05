import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TrustBadges } from './components/TrustBadges';
import { About } from './components/About';
import { ProductsSection } from './components/ProductsSection';
import { QualityTesting } from './components/QualityTesting';
import { Shipping } from './components/Shipping';
import { Disclaimer } from './components/Disclaimer';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen font-['Outfit']" style={{ background: 'var(--white)', color: 'var(--dark-text)' }}>
      <Header />
      <Hero />
      <TrustBadges />
      <About />
      <ProductsSection />
      <QualityTesting />
      <Shipping />
      <Disclaimer />
      <FinalCTA />
      <Footer />
    </div>
  );
}
