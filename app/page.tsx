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
    <main className=" bg-[#272727] text-white">
      {/* Hero */}
      <section className="px-3 sm:px-6 lg:px-12">
        <HeroSection />
      </section>

      {/* Decorative Diagonal */}
      <section className="relative overflow-hidden min-h-[200px] -top-33 sm:-top-20 px-3 sm:px-6">
        <DiagonalStrips />
      </section>

      {/* Goals */}
      <section className="relative md:container -top-45 sm:top-0 md:mx-auto px-3 sm:px-6">
        <GoalsSection />
      </section>

      {/* About */}
      <section className="sm:py-10 px-3 sm:px-6 relative -top-37 sm:top-0">
        <div className="bg-[#F15C36] rounded-2xl p-2 sm:p-5 overflow-hidden">
          <AboutSection />
        </div>
      </section>

      {/* Services */}
      <section className="sm:py-10 px-3 sm:px-6 relative -top-30 sm:top-0">
        <ServicesSection />
      </section>

      {/* Testimonials */}
      <section className="sm:pt-10 px-3 sm:px-6 z-10 relative -top-15 sm:top-2 bg-[#272727]">
        <TestimonialSection />
      </section>

      <section className="relative max-w-[250px] sm:max-w-[500px] lg:max-w-[800px] mx-auto -top-15 sm:top-0.5 z-2 bg-[#272727]">
        <Image
          src="/images/ui/orange_divider_strip.png"
          alt="vector divider"
          width={800}
          height={40}
          className="w-full h-[10px] sm:h-auto"
          priority
        />
      </section>

      {/* Onboarding */}
      <section className="sm:pb-10 relative -top-15.5 sm:-top-10 sm:pt-10 px-3 sm:px-6 bg-[#272727]">
        <MultiStepOnboarding />
      </section>
    </main>
  );
}
