import Navbar from "@/components/ui/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import FeaturedBurgers from "@/components/sections/FeaturedBurgers";
import BuildYourOwn from "@/components/sections/BuildYourOwn";
import SpecialOffers from "@/components/sections/SpecialOffers";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import CustomerReviews from "@/components/sections/CustomerReviews";
import GallerySection from "@/components/sections/GallerySection";
import ReservationSection from "@/components/sections/ReservationSection";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="w-full relative selection:bg-[#FF5A00] selection:text-white">
      <Navbar />
      <HeroSection />
      <FeaturedBurgers />
      <BuildYourOwn />
      <SpecialOffers />
      <WhyChooseUs />
      <GallerySection />
      <CustomerReviews />
      <ReservationSection />
      <Footer />
    </main>
  );
}
