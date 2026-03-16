import React from "react";
import { AwardsSection } from "./sections/AwardsSection/AwardsSection";
import { BrandingSection } from "./sections/BrandingSection/BrandingSection";
import { WhyChooseUsSection } from "./sections/WhyChooseUsSection/WhyChooseUsSection";
import { AboutUsSection } from "./sections/AboutUsSection/AboutUsSection";
import { FooterSection } from "./sections/FooterSection/FooterSection";
import { HeroSection } from "./sections/HeroSection/HeroSection";
import { IntroSection } from "./sections/IntroSection/IntroSection";
import { PracticeAreasSection } from "./sections/PracticeAreasSection/PracticeAreasSection";
import { TestimonialsSection } from "./sections/TestimonialsSection/TestimonialsSection";
import { CTASection } from "./sections/CTASection/CTASection";

export const Frame = (): JSX.Element => {
  return (
    <div className="relative w-full">
      <div className="relative bg-white">
        <BrandingSection />
        <AwardsSection />
        <IntroSection />
        <CTASection />
        <PracticeAreasSection />
        <WhyChooseUsSection />
        <AboutUsSection />
        <TestimonialsSection />
        <FooterSection />
      </div>
    </div>
  );
};
