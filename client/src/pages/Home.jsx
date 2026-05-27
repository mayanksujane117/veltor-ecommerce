import Navbar from "../components/common/Navbar";
import HeroSection from "../components/home/HeroSection";
import CategoryGrid from "../components/home/CategoryGrid";
import FeaturesBar from "../components/home/FeaturesBar";
import BrandSection from "../components/home/BrandSection";
import MenSection from "../components/home/MenSection";
import WomenSection from "../components/home/WomenSection";
import Footer from "../components/common/Footer";
import CollectionsSection from "../components/home/CollectionsSection";

function Home() {
  return (
    <div className="bg-black text-white overflow-hidden">
      <Navbar />
      <HeroSection />
      <CollectionsSection />
      <FeaturesBar />
      <BrandSection />
      <Footer />

    </div>
  );
}

export default Home;