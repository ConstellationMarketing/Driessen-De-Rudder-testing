import { Facebook, Twitter, Linkedin, MapPin, Phone } from "lucide-react";
import React from "react";

export const FooterSection = (): JSX.Element => {
  return (
    <footer className="w-full bg-gradient-to-r from-gray-900 to-black py-10 md:py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 mb-8 md:mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-6">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-[#b89158] rounded-full flex items-center justify-center mr-3">
                <span className="text-white font-bold text-lg md:text-xl">⚖</span>
              </div>
              <div>
                <h1 className="text-white font-bold text-lg md:text-xl lg:text-2xl [font-family:'Poppins',Helvetica]">
                  CONSTELLATION LAW
                </h1>
                <p className="text-gray-300 text-xs md:text-sm [font-family:'Roboto',Helvetica] font-light">
                  Federal Defense Attorneys
                </p>
              </div>
            </div>
            <p className="[font-family:'Roboto',Helvetica] font-light text-gray-300 text-sm md:text-base leading-[20px] md:leading-[24px] mb-6">
              Defending your rights and protecting your future with experienced federal criminal defense representation.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-8 h-8 md:w-10 md:h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#b89158] transition-colors cursor-pointer">
                <Facebook className="w-4 h-4 md:w-5 md:h-5 text-white" />
              </a>
              <a href="#" className="w-8 h-8 md:w-10 md:h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#b89158] transition-colors cursor-pointer">
                <Twitter className="w-4 h-4 md:w-5 md:h-5 text-white" />
              </a>
              <a href="#" className="w-8 h-8 md:w-10 md:h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#b89158] transition-colors cursor-pointer">
                <Linkedin className="w-4 h-4 md:w-5 md:h-5 text-white" />
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-1 md:col-span-1">
            <h3 className="[font-family:'Poppins',Helvetica] font-bold text-white text-lg md:text-xl mb-4 md:mb-6">
              Contact Information
            </h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="w-5 h-5 md:w-6 md:h-6 bg-[#b89158] rounded-full flex items-center justify-center mr-2 md:mr-3 mt-1 flex-shrink-0">
                  <MapPin className="w-3 h-3 md:w-4 md:h-4 text-white" />
                </div>
                <div>
                  <p className="[font-family:'Roboto',Helvetica] font-light text-gray-300 text-sm md:text-base leading-[18px] md:leading-[24px]">
                    123 Main Street, Suite 456<br />
                    Chicago, IL 60601
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-5 h-5 md:w-6 md:h-6 bg-[#b89158] rounded-full flex items-center justify-center mr-2 md:mr-3 mt-1 flex-shrink-0">
                  <Phone className="w-3 h-3 md:w-4 md:h-4 text-white" />
                </div>
                <div>
                  <a href="tel:+15551234567" className="[font-family:'Roboto',Helvetica] font-semibold text-white text-base md:text-lg hover:text-[#b89158] transition-colors">
                    (555) 123-4567
                  </a>
                  <p className="[font-family:'Roboto',Helvetica] font-light text-gray-300 text-xs md:text-sm">
                    Available 24/7
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Services */}
          <div className="lg:col-span-1 md:col-span-2 lg:col-span-1">
            <h3 className="[font-family:'Poppins',Helvetica] font-bold text-white text-lg md:text-xl mb-4 md:mb-6">
              Our Services
            </h3>
            <div className="space-y-3">
              <p className="[font-family:'Roboto',Helvetica] font-light text-gray-300 text-sm md:text-base">
                Federal Criminal Defense
              </p>
              <p className="[font-family:'Roboto',Helvetica] font-light text-gray-300 text-sm md:text-base">
                White-collar Crimes
              </p>
              <p className="[font-family:'Roboto',Helvetica] font-light text-gray-300 text-sm md:text-base">
                Drug Offenses
              </p>
              <p className="[font-family:'Roboto',Helvetica] font-light text-gray-300 text-sm md:text-base">
                Fraud and Embezzlement
              </p>
              <p className="[font-family:'Roboto',Helvetica] font-light text-gray-300 text-sm md:text-base">
                RICO Cases
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-6 md:pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <p className="[font-family:'Roboto',Helvetica] font-light text-gray-400 text-xs md:text-sm text-center md:text-left">
                © 2025 Constellation Law. All Rights Reserved.
              </p>
            </div>
            <div className="flex items-center space-x-4 md:space-x-6">
              <a href="#" className="[font-family:'Roboto',Helvetica] font-light text-gray-400 text-xs md:text-sm hover:text-[#b89158] transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="[font-family:'Roboto',Helvetica] font-light text-gray-400 text-xs md:text-sm hover:text-[#b89158] transition-colors">
                Terms of Service
              </a>
              <a href="#" className="[font-family:'Roboto',Helvetica] font-light text-gray-400 text-xs md:text-sm hover:text-[#b89158] transition-colors">
                Disclaimer
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
