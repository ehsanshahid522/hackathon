import Navbar from './components/Navbar';
import TopBanner from './components/TopBanner';
import Hero from './sections/Hero';
import BenefitCards from './sections/BenefitCards';
import BrandsMarquee from './sections/BrandsMarquee';
import ProductPromoSection from './sections/ProductPromoSection';
import CatalogSection from './sections/CatalogSection';
import FeaturesGrid from './sections/FeaturesGrid';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-brand-dark font-inter overflow-x-hidden">
      <TopBanner />
      <Navbar />

      <main>
        <Hero />
        <BenefitCards />
        <BrandsMarquee />
        <ProductPromoSection />
        <CatalogSection />
        <FeaturesGrid />
      </main>

      <Footer />
    </div>
  );
}

export default App;
