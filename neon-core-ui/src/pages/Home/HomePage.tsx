import { Benefits } from "../../components/home/Benefits";
import { Categories } from "../../components/home/Categories";
import { DropSection } from "../../components/home/DropSection";
import { FeaturedProducts } from "../../components/home/FeaturedProducts";
import { Hero } from "../../components/home/Hero";
import { Footer } from "../../components/layout/Footer";
import { Navbar } from "../../components/layout/Navbar";

export function HomePage() {
  return (
    <>
      <Navbar />

      <Hero />

      <Categories />

      <FeaturedProducts />

      <DropSection />

      <Benefits />

      <Footer />
    </>
  );
}