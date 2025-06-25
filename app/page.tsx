import {
  DiagonalStrips,
  HeroSection,
  GoalsSection,
  ServicesSection,
  MultiStepOnboarding,
  TestimonialSection,
} from "./components/Home";
import AboutSection from "./components/About/AboutSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#272727] text-white">
      {/* Navigation */}

      {/* Hero Section */}
      <section className="px-6 lg:px-12">
        <HeroSection />
      </section>
      {/* Diagonal Stripes */}

      <section className="relative overflow-hidden min-h-[200px] -top-16 px-6 ">
        <DiagonalStrips />
      </section>

      {/* Goals Section */}
      <section className="container mx-auto px-6 py-10 lg:py-10">
        <GoalsSection />
      </section>
      {/* About section */}
      <section className=" py-10 px-6  ">
        <div className="bg-[#F15C36] overflow-hidden  rounded-lg p-5 ">
          <AboutSection />
        </div>
      </section>
      <section className=" py-10 px-6">
        <ServicesSection />
      </section>
      <section className="pt-10 px-6 z-10 relative top-2 bg-[#272727]">
        <TestimonialSection />
      </section>
      <section className="relative w-[700px] left-90 top-0.5  z-2 bg-[#272727]">
        <img
          src="/landingPage/Vector 20.png"
          className="w-[700px]"
          alt="vector 20"
        />
      </section>
      <section className="pb-10 px-6 bg-[#272727]">
        <MultiStepOnboarding />
      </section>
    </main>
  );
}
