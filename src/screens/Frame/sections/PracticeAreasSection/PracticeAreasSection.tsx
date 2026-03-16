import { Building2, Pill, CreditCard, Shield, Users, Scale } from "lucide-react";
import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

export const PracticeAreasSection = (): JSX.Element => {
  const services = [
    {
      name: "White-collar Crimes",
      icon: Building2,
      description: "Defending against complex financial crimes, securities fraud, and corporate misconduct with strategic legal expertise."
    },
    {
      name: "Drug Offenses",
      icon: Pill,
      description: "Comprehensive defense for federal drug charges including trafficking, distribution, and possession cases."
    },
    {
      name: "Fraud and Embezzlement",
      icon: CreditCard,
      description: "Expert representation for fraud allegations, embezzlement charges, and financial crime investigations."
    },
    {
      name: "Cybercrime",
      icon: Shield,
      description: "Specialized defense against computer crimes, hacking charges, and digital fraud allegations."
    },
    {
      name: "Conspiracy Charges",
      icon: Users,
      description: "Strategic defense for conspiracy allegations and complex multi-defendant federal cases."
    },
    {
      name: "RICO Cases",
      icon: Scale,
      description: "Experienced representation in racketeering cases and organized crime investigations."
    },
  ];

  return (
    <section className="relative w-full bg-[url('https://images.pexels.com/photos/5668858/pexels-photo-5668858.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1')] bg-cover bg-center py-12 md:py-20 lg:py-24">
      <div className="absolute inset-0 bg-black/80"></div>
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="relative z-10 text-center mb-12 md:mb-16">
          <h2 className="[font-family:'Poppins',Helvetica] font-extrabold text-white text-3xl md:text-4xl lg:text-5xl leading-[35px] md:leading-[45px] lg:leading-[55px] tracking-[0] mb-6">
            Federal Criminal Defense
          </h2>

          <p className="[text-shadow:0px_0px_6px_#00000066] [font-family:'Roboto',Helvetica] font-light text-gray-200 text-lg md:text-xl lg:text-2xl tracking-[0] leading-[26px] md:leading-[30px] lg:leading-[34px] max-w-4xl mx-auto">
            At Constellation Law, we provide comprehensive federal criminal defense across all major practice areas
          </p>
        </div>

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <Card key={index} className="bg-black/60 border border-[#b89158]/30 backdrop-blur-sm hover:bg-black/70 hover:border-[#b89158]/50 transition-all duration-300 group">
              <CardContent className="p-6 md:p-8 text-center">
                <div className="mb-6">
                  <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-r from-[#b89158] to-[#d4a574] rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <service.icon className="w-8 h-8 md:w-10 md:h-10 text-white" />
                  </div>
                </div>

                <h3 className="[font-family:'Poppins',Helvetica] font-bold text-white text-xl md:text-2xl tracking-[0] leading-[24px] md:leading-[28px] mb-4">
                  {service.name}
                </h3>

                <p className="[font-family:'Roboto',Helvetica] font-light text-gray-300 text-sm md:text-base tracking-[0] leading-[20px] md:leading-[24px]">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="relative z-10 text-center mt-12 md:mt-16">
          <p className="[font-family:'Roboto',Helvetica] font-light text-gray-300 text-base md:text-lg mb-8">
            Facing federal charges? Don't wait - contact us immediately for expert legal representation.
          </p>
          <div className="flex justify-center">
            <a 
              href="tel:+15551234567" 
              className="bg-gradient-to-r from-[#b89158] to-[#d4a574] hover:from-[#a67d47] hover:to-[#b89158] text-white font-semibold px-8 py-4 rounded-full shadow-lg transform hover:scale-105 transition-all duration-300 [font-family:'Roboto',Helvetica] text-lg"
            >
              Call (555) 123-4567 Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};