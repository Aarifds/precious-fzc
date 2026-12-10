"use client";

import HeroSection from "@/components/home/HeroSection/HeroSection.jsx";
import CompanyIntro from "@/components/home/CompanyIntro/CompanyIntro.jsx";
import CategoriesPreview from "@/components/home/CategoriesPreview/CategoriesPreview.jsx";
import WhyChooseUs from "@/components/home/WhyChooseUs/WhyChooseUs.jsx";
import BusinessApproach from "@/components/home/BusinessApproach/BusinessApproach.jsx";
import MarketsTeaser from "@/components/home/MarketsTeaser/MarketsTeaser.jsx";
import EnquiryCta from "@/components/home/EnquiryCta/EnquiryCta.jsx";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CompanyIntro />
      <CategoriesPreview />
      <WhyChooseUs />
      <BusinessApproach />
      <MarketsTeaser />
      <EnquiryCta />
    </>
  );
}
