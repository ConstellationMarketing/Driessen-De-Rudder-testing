import { CheckIcon } from "lucide-react";
import React from "react";
import { ContactForm } from "./ContactForm.tsx";

const services = [
  "Fraud and Embezzlement",
  "White-collar Crimes",
  "Drug Offenses",
];

export const BrandingSection = (): JSX.Element => {
  return (
    <section className="relative w-full min-h-[600px] bg-blend-darken [background:url(../background-overlay.png)_50%_50%_/_cover,linear-gradient(0deg,rgba(0,0,0,0.64)_0%,rgba(0,0,0,0.64)_100%)]">
      <header className="w-full h-auto md:h-[83px] bg-black">
        <div className="flex flex-col md:flex-row justify-between items-center h-full py-4 md:py-0">
          <div className="ml-4 md:ml-24 mb-4 md:mb-0">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-[#b89158] rounded-full flex items-center justify-center mr-3">
                <span className="text-white font-bold text-xl">⚖</span>
              </div>
              <div>
                <h1 className="text-white font-bold text-lg md:text-xl [font-family:'Poppins',Helvetica]">
                  CONSTELLATION LAW
                </h1>
                <p className="text-gray-300 text-xs md:text-sm [font-family:'Roboto',Helvetica] font-light">
                  Federal Defense Attorneys
                </p>
              </div>
            </div>
          </div>

          <div className="w-full md:w-[521px] h-auto md:h-[83px] bg-[#b89158] flex justify-center md:justify-end">
            <div className="w-full md:w-[521px] h-auto md:h-[83px] bg-[#b89158] flex flex-col justify-center items-center py-4 md:py-0">
              <a href="tel:+15551234567" className="[font-family:'Poppins',Helvetica] font-extrabold text-white text-lg md:text-[21px] text-center tracking-[1.00px] md:tracking-[2.00px] leading-[20px] md:leading-[23.1px] hover:text-gray-200 transition-colors">
                (555) 123-4567
              </a>
              <div className="[font-family:'Roboto',Helvetica] font-medium text-white text-[10px] md:text-[11px] text-center tracking-[2.00px] md:tracking-[4.00px] leading-[16px] md:leading-[19.8px] whitespace-nowrap">
                CALL YOUR ATTORNEY
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="relative w-full flex flex-col lg:flex-row py-8 md:py-20 min-h-[600px] bg-[url('https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1')] bg-cover bg-center">
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="flex-1 mx-4 md:ml-24 md:mr-8 flex flex-col justify-center mb-8 lg:mb-0">
          <div className="relative z-10 [text-shadow:0px_0px_6.9px_#00000066] [font-family:'Roboto',Helvetica] font-light text-white text-lg md:text-[23px] tracking-[-0.5px] md:tracking-[-1.00px] leading-[20px] md:leading-[25.3px] text-center lg:text-left mb-4 md:mb-[25px]">
            LA FEDERAL DEFENSE ATTORNEYS
          </div>

          <h1 className="relative z-10 [text-shadow:0px_0px_16.5px_#00000066] [font-family:'Poppins',Helvetica] font-extrabold text-2xl md:text-4xl lg:text-[48px] tracking-[-0.5px] md:tracking-[-1.00px] leading-[28px] md:leading-[40px] lg:leading-[52px] mb-4 md:mb-[24px] max-w-[800px] text-center lg:text-left">
            <span className="text-white tracking-[-0.3px] md:tracking-[-0.55px]">
              YOUR REPUTATION, YOUR FREEDOM,
              <br />
            </span>
            <span className="text-[#b89158] tracking-[-0.3px] md:tracking-[-0.55px]">
              AND YOUR LIFE MATTERS
            </span>
          </h1>

          <p className="relative z-10 [text-shadow:0px_0px_6.9px_#00000066] [font-family:'Roboto',Helvetica] font-light text-[#cbd5e0] text-base md:text-lg lg:text-[20px] tracking-[0] leading-[24px] md:leading-[28px] mb-6 md:mb-[40px] max-w-[600px] text-center lg:text-left">
            We&apos;ll help you defend your case and get your life back on track
          </p>

          <div className="relative z-10 flex flex-col gap-2 md:gap-[9px] items-center lg:items-start">
            {services.map((service, index) => (
              <div
                key={index}
                className="flex items-center gap-3 md:gap-[15px] h-auto md:h-[39px] py-2"
              >
                <div className="w-6 h-6 md:w-8 md:h-8 bg-[#b89158] rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckIcon className="w-3 h-3 md:w-5 md:h-5 text-white" />
                </div>
                <span className="[font-family:'Roboto',Helvetica] font-light text-white text-sm md:text-base tracking-[0] leading-[20px] md:leading-[28.8px]">
                  {service}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 w-full lg:w-[420px] mx-4 lg:mr-24 flex items-center justify-center">
          <ContactForm />
        </div>
      </main>
    </section>
  );
};
