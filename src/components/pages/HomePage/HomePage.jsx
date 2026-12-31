import HeroSection from "@/components/home/HeroSection/HeroSection";
import CategoriesPreview from "@/components/home/CategoriesPreview/CategoriesPreview";
import MarketsTeaser from "@/components/home/MarketsTeaser/MarketsTeaser";
import CompanyIntro from "@/components/home/CompanyIntro/CompanyIntro";
import BusinessApproach from "@/components/home/BusinessApproach/BusinessApproach";
import WhyChooseUs from "@/components/home/WhyChooseUs/WhyChooseUs";
import EnquiryCta from "@/components/home/EnquiryCta/EnquiryCta";
import PageTransition from "@/components/common/PageTransition/PageTransition";

export default function HomePage() {
  return (
    <PageTransition>
      <HeroSection />
      <CategoriesPreview />
      <MarketsTeaser />
      <CompanyIntro />
      <BusinessApproach />
      <WhyChooseUs />
      <EnquiryCta />
    </PageTransition>
  );
}
