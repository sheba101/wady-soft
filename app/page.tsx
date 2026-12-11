
"use client";

import { useLanguage } from "@/hooks/useLanguage";

import ClientsSection from "@/components/home/ClientsSection";
import ExpertiseSection from "@/components/home/ExpertiseSection";
import FaqSection from "@/components/home/FaqSection";
import HeroSection from "@/components/home/HeroSection";
import PackagesSection from "@/components/home/PackagesSection";
import ProcessSection from "@/components/home/ProcessSection";
import ServicesSection from "@/components/home/ServicesSection";
import BottomNav from "@/components/layout/BottomNav";
import Navbar from "@/components/layout/Navbar";
import AboutSection from "@/components/home/AboutSection";

export default function Home() {
  const { lang, changeLanguage  } = useLanguage();

  return (
    <>
      <Navbar />
      <BottomNav />

      <HeroSection lang={lang} />
      <ServicesSection lang={lang} />
      <ExpertiseSection lang={lang} />
      <ProcessSection lang={lang} />
      <ClientsSection lang={lang} />
      <PackagesSection lang={lang} />
      <FaqSection lang={lang} />
      <AboutSection lang={lang} />
    </>
  );
}
