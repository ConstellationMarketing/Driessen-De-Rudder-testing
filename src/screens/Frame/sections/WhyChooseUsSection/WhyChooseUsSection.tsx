import { Scale, Trophy, Users, Shield, Clock, Award } from "lucide-react";
import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

export const WhyChooseUsSection = (): JSX.Element => {
  const features = [
    {
      icon: Scale,
      title: "Experienced Attorneys",
      description:
        "Our team consists of highly experienced federal defense attorneys with a deep understanding of federal law and the Illinois legal system. We have successfully defended numerous clients in federal courts and have a reputation for achieving favorable outcomes.",
    },
    {
      icon: Users,
      title: "Personalized Strategy",
      description:
        "We recognize that every case is unique. Our attorneys work closely with you to develop a personalized legal strategy tailored to your specific situation. This approach allows us to address the nuances of your case and build a robust defense.",
    },
    {
      icon: Trophy,
      title: "Proven Results",
      description:
        "Constellation Law has a history of delivering positive results for our clients. Our attorneys have successfully secured acquittals, reduced charges, and obtained favorable plea bargains. Explore our reviews to see the difference our legal expertise can make.",
    },
  ];

  return (
    <section className="w-full bg-white py-10 md:py-16">
      <div className="container mx-auto px-4 md:px-12">
        <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#333333] text-2xl md:text-3xl lg:text-4xl text-center tracking-[0] leading-[28px] md:leading-[35px] lg:leading-[39.6px] mb-8 md:mb-16">
          Why Choose Us?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <Card
                key={index}
                className="border-none shadow-none bg-transparent"
              >
                <CardContent className="flex flex-col items-center text-center p-6">
                  <div className="mb-6 md:mb-8">
                    <div className="w-12 h-12 md:w-16 md:h-16 bg-[#b89158] rounded-full flex items-center justify-center mb-2">
                      <IconComponent className="w-6 h-6 md:w-8 md:h-8 text-white" />
                    </div>
                  </div>

                  <h3 className="[font-family:'Poppins',Helvetica] font-extrabold text-[#333333] text-lg md:text-xl lg:text-[21px] tracking-[0] leading-[24px] md:leading-[30px] lg:leading-[37.8px] mb-4 md:mb-6">
                    {feature.title}
                  </h3>

                  <p className="[font-family:'Roboto',Helvetica] font-light text-[#666666] text-sm md:text-base lg:text-lg tracking-[0] leading-[20px] md:leading-[22px] lg:leading-[23.8px] max-w-md">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
