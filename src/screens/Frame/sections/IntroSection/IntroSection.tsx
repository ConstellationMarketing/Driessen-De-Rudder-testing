import React from "react";

export const IntroSection = (): JSX.Element => {
  return (
    <section className="w-full bg-white py-10 md:py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
          <div className="flex-shrink-0 w-full lg:w-[415px] h-[200px] md:h-[277px] rounded-lg overflow-hidden shadow-lg">
            <img 
              src="https://images.pexels.com/photos/5668772/pexels-photo-5668772.jpeg?auto=compress&cs=tinysrgb&w=415&h=277&dpr=1"
              alt="Legal consultation"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex-1 max-w-[653px] text-center lg:text-left">
            <h2 className="font-extrabold text-[#333333] text-2xl md:text-3xl lg:text-4xl leading-[28px] md:leading-[35px] lg:leading-[39.6px] [font-family:'Poppins',Helvetica] tracking-[0] mb-4 md:mb-6">
              Defending Your Rights, Protecting
              <br />
              Your Future
            </h2>

            <p className="[font-family:'Roboto',Helvetica] font-light text-black text-sm md:text-base lg:text-lg tracking-[0] leading-[22px] md:leading-[25px] lg:leading-[27px]">
              At Constellation Law, our experienced team of attorneys is
              dedicated to providing
              <br className="hidden lg:block" />
              unparalleled legal representation for individuals facing federal
              charges in Illinois.
              <br className="hidden lg:block" />
              With a proven track record of success, we are committed to
              protecting your rights
              <br className="hidden lg:block" />
              and securing the best possible outcome for your case. We are ready
              to serve you,
              <br className="hidden lg:block" />
              no matter your current situation. Let us help.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
