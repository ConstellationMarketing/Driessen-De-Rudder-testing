import React from "react";
import { Button } from "../../../../components/ui/button";

export const CTASection = (): JSX.Element => {
  return (
    <section className="w-full bg-gradient-to-r from-gray-900 to-black py-10 md:py-16">
      <div className="max-w-6xl mx-auto px-4 md:px-12">
        <div className="flex flex-col items-center space-y-8">
          <h2 className="[font-family:'Poppins',Helvetica] font-extrabold text-white text-3xl md:text-4xl lg:text-5xl text-center tracking-[0] leading-[35px] md:leading-[45px] lg:leading-[50px] mb-4">
            Free Consultation
          </h2>
          <p className="text-gray-300 text-lg md:text-xl text-center [font-family:'Roboto',Helvetica] font-light mb-8 px-4">
            Get expert legal advice from experienced federal defense attorneys
          </p>

          <Button className="bg-gradient-to-r from-[#b89158] to-[#d4a574] hover:from-[#a67d47] hover:to-[#b89158] h-auto px-6 md:px-12 py-4 md:py-6 flex items-center gap-3 md:gap-4 rounded-full shadow-2xl transform hover:scale-105 transition-all duration-300">
            <div className="w-6 h-6 md:w-8 md:h-8 bg-white/20 rounded-full flex items-center justify-center">
              <span className="text-white text-base md:text-lg">📞</span>
            </div>
            <a href="tel:+15551234567" className="[font-family:'Roboto',Helvetica] font-semibold text-white text-lg md:text-xl lg:text-2xl tracking-[0.5px] md:tracking-[1.00px] leading-[24px] md:leading-[34px] hover:text-gray-200 transition-colors">
              (555) 123-4567
            </a>
          </Button>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8 mt-8">
            <div className="flex items-center gap-2 text-gray-300">
              <div className="w-3 h-3 bg-[#b89158] rounded-full"></div>
              <span className="text-xs md:text-sm [font-family:'Roboto',Helvetica]">Available 24/7</span>
            </div>
            <div className="flex items-center gap-2 text-gray-300">
              <div className="w-3 h-3 bg-[#b89158] rounded-full"></div>
              <span className="text-xs md:text-sm [font-family:'Roboto',Helvetica]">Confidential</span>
            </div>
            <div className="flex items-center gap-2 text-gray-300">
              <div className="w-3 h-3 bg-[#b89158] rounded-full"></div>
              <span className="text-xs md:text-sm [font-family:'Roboto',Helvetica]">No Obligation</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
