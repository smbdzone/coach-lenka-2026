import {
  DiagonalStrips,
  HeroSection,
  GoalsSection,
  ServicesSection,
  MultiStepOnboarding,
  TestimonialSection,
} from "./components/homeSections";

import AboutSection from "@/app/components/aboutSections/AboutSection";

import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#272727] text-white">
      {/* Hero */}
      <section className="px-6 lg:px-12">
        <HeroSection />
      </section>

      {/* Decorative Diagonal */}
      <section className="relative overflow-hidden min-h-[200px] -top-16 px-6">
        <DiagonalStrips />
      </section>

      {/* Goals */}
      <section className="container mx-auto px-6 py-10">
        <GoalsSection />
      </section>

      {/* About */}
      <section className="py-10 px-6">
        <div className="bg-[#F15C36] rounded-2xl p-5 overflow-hidden">
          <AboutSection />
        </div>
      </section>

      {/* Services */}
      <section className="py-10 px-6">
        <ServicesSection />
      </section>

      {/* Testimonials */}
      <section className="pt-10 px-6 z-10 relative top-2 bg-[#272727]">
        <TestimonialSection />
      </section>

      {/* Divider Image */}
      <section className="relative max-w-[800px] mx-auto top-0.5 z-2 bg-[#272727]">
        <Image
          src="/images/ui/orange_divider_strip.png"
          alt="vector divider"
          width={800}
          height={40}
          className="w-full h-auto"
          priority
        />
      </section>

      {/* Onboarding */}
      <section className="pb-10 px-6 bg-[#272727]">
        <MultiStepOnboarding />
      </section>
    </main>
  );
}
