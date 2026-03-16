import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

export const TestimonialsSection = (): JSX.Element => {
  const testimonials = [
    {
      quote:
        "Very knowledgeable and personable person, makes you feel comfortable and proves he wants to help you with your case!",
      author: "– Tim M.",
    },
    {
      quote:
        "Constellation Law did a fabulous job on handling my case. I will recommend them to anyone. They were concerned and informed and handled everything professionally. Thank you again for doing what you do so well.",
      author: "– Charles M.",
    },
    {
      quote:
        "Very Supportive and helpful made me feel like he can actually help and always had the answer to my question and was very friendly.",
      author: "– Marcelleno C.",
    },
  ];

  return (
    <section className="w-full bg-gradient-to-b from-gray-50 to-white py-10 md:py-20">
      <div className="container mx-auto px-4 md:px-12">
        <h2 className="text-center text-2xl md:text-4xl lg:text-5xl font-extrabold text-[#333333] leading-[28px] md:leading-[50px] lg:leading-[60px] [font-family:'Poppins',Helvetica] tracking-[0] mb-4">
          Testimonials
        </h2>
        <p className="text-center text-base md:text-lg lg:text-xl text-gray-600 [font-family:'Roboto',Helvetica] font-light mb-8 md:mb-16">
          What our clients say about our legal services
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-white border border-gray-200 shadow-lg hover:shadow-xl transition-shadow duration-300 rounded-xl">
              <CardContent className="p-4 md:p-6 lg:p-8">
                <div className="text-center mb-6">
                  <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-r from-[#b89158] to-[#d4a574] rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white text-lg md:text-2xl">💬</span>
                  </div>
                  <div className="flex justify-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-[#b89158] text-lg md:text-xl">★</span>
                    ))}
                  </div>
                </div>
                <div className="text-center">
                  <p className="[font-family:'Roboto',Helvetica] font-normal text-gray-700 text-sm md:text-base lg:text-lg tracking-[0] leading-[20px] md:leading-[24px] lg:leading-[28px] mb-4 md:mb-6 italic">
                    {testimonial.quote}
                  </p>
                  <p className="[font-family:'Roboto',Helvetica] font-semibold text-[#b89158] text-sm md:text-base lg:text-lg tracking-[0] leading-[20px] md:leading-[24px] lg:leading-[27px]">
                    {testimonial.author}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
