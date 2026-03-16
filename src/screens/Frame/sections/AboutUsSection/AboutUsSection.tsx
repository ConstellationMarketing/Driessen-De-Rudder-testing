import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

export const AboutUsSection = (): JSX.Element => {
  return (
    <section className="w-full bg-gray-50 py-10 md:py-20">
      <div className="container mx-auto max-w-6xl px-4 md:px-12">
        <Card className="bg-transparent border-none shadow-none">
          <CardContent className="p-0">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
              <div className="space-y-6 md:space-y-8 text-center lg:text-left order-2 lg:order-1">
                <h2 className="[font-family:'Poppins',Helvetica] font-extrabold text-[#333333] text-2xl md:text-3xl lg:text-4xl tracking-[0] leading-[28px] md:leading-[35px] lg:leading-[39.6px]">
                  Victor J. Montgomery
                </h2>

                <div className="[font-family:'Roboto',Helvetica] font-light text-black text-sm md:text-base lg:text-lg tracking-[0] leading-[22px] md:leading-[26px] lg:leading-[28.8px]">
                  Victor J. Montgomery is the esteemed founder and managing
                  attorney of Montgomery Legal Associates, a distinguished law
                  firm proficient in handling an extensive array of criminal and
                  civil cases across various jurisdictions in the State of
                  California.
                  <br className="hidden md:block" />
                  <br className="hidden md:block" />
                  Commencing his legal journey as a prosecutor, Mr. Montgomery
                  garnered invaluable experience representing the
                  government&apos;s interests in litigation. In 2015, he
                  established Montgomery Legal Associates with a commitment to
                  safeguarding and advocating for the rights of individuals
                  facing criminal allegations. Leveraging his background in
                  prosecution, Mr. Montgomery adopts a tenacious approach to
                  criminal litigation, consistently securing legal triumphs for
                  his clients and adeptly negotiating favorable resolutions when
                  a trial is not in the best interest of the client.
                </div>
              </div>
              
              <div className="flex justify-center lg:justify-end order-1 lg:order-2">
                <div className="w-full max-w-[350px] md:max-w-[450px] h-[300px] md:h-[400px] lg:h-[520px] rounded-lg overflow-hidden shadow-xl">
                  <img 
                    src="https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg?auto=compress&cs=tinysrgb&w=450&h=520&dpr=1"
                    alt="Victor J. Montgomery - Managing Attorney"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}