import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CompanyStats from "@/components/CompanyStats";
import CategoryGrid from "@/components/CategoryGrid";
import CustomProjectBanner from "@/components/CustomProjectBanner";
import ReviewsSection from "@/components/ReviewsSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#0B1D3A]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <CompanyStats />
        <CategoryGrid />
        <CustomProjectBanner />
        <ReviewsSection />
      </main>
      <Footer />
    </div>
  );
}
