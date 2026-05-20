import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Specials from "@/components/Specials";
import BuildYourOwn from "@/components/BuildYourOwn";
import Experience from "@/components/Experience";
import Locations from "@/components/Locations";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import RatingOption from "@/components/RatingOption";
import Reservation from "@/components/Reservation";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <Navbar />
      <Hero />
      <Specials />
      <BuildYourOwn />
      <Experience />
      <Locations />
      <Gallery />
      <Testimonials />
      <RatingOption />
      <Reservation />
      <Footer />
    </main>
  );
}
