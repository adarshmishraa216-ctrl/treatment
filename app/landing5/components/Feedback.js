"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";
import Image from "next/image";

const ClientFeedback = () => {
  const testimonials = [
    {
      name: "George R",
      feedback:
        "Just over 1 week since I had my FUE procedure and so far so good! I can't recommend Dr Arshad and his team highly enough. The day of the procedure was a great experience, very professional and welcoming.",
    },
    {
      name: "Ryan E",
      feedback:
        "Dr. Arshad was very knowledgeable and discusses in length what results you personally want to make sure it is something you are going to be happy with. His patience, guidance and top-class work is unmatched!",
    },
    {
      name: "Jon G",
      feedback:
        "I can’t praise and thank Dr Arshad and his wonderful team enough. I have my hairline back and it's only going to get better and thicker. I’m sure by 12 months the results will be amazing.",
    },
    {
      name: "Fraser H",
      feedback:
        "Thinking about a hair transplant for a while but was wary. Had a consultation with the Hair Dr and they were brilliant. Always had me in mind and dealt with professionally and expertly.",
    },
    {
      name: "Jonathan E",
      feedback:
        "I researched every clinic. Dr Arshad stood out as by far the most qualified and experienced. 8 months on, I could not be happier with the results and the aftercare.",
    },
  ];

  return (
    <section className="relative bg-white py-24 px-6 sm:px-10 md:px-16 lg:px-24 overflow-hidden">

      {/* LIGHT BLUE BACKGROUND CIRCLE */}
      <div className="absolute top-0 right-0 w-[950px] h-[950px] bg-[#E5F4FF] rounded-full opacity-60 translate-x-1/3 -translate-y-1/3"></div>

      {/* HEADING */}
      <div className="relative z-20 text-center mb-16 max-w-4xl mx-auto">
        <p className="text-[#1B1F53] text-sm uppercase tracking-[0.25em] font-semibold mb-3">
          1000'S OF 5-STAR REVIEWS
        </p>

        <h2
          className="text-[34px] sm:text-[46px] text-[#0D1B2A] mb-4 font-semibold"
          style={{ fontFamily: '"DM Serif Display", serif' }}
        >
          See What Our Patients Say About Us
        </h2>

        <p className="text-gray-600 text-[18px]">
          We work hard to be rated 5 stars across the internet
        </p>
      </div>

      {/* SWIPER */}
      <Swiper
        modules={[Autoplay]}
        spaceBetween={25}
        slidesPerView={1.1}
        breakpoints={{
          768: { slidesPerView: 2.1 },
          1024: { slidesPerView: 3 },
        }}
        loop={true}
        autoplay={{ delay: 3500, disableOnInteraction: false }}
        className="relative z-20 max-w-7xl mx-auto"
      >
        {testimonials.map((item, index) => (
          <SwiperSlide key={index}>
            <div
              className="
                bg-white rounded-xl shadow-lg border border-[#E6EEF7]
                overflow-hidden transition-all duration-300 hover:shadow-2xl
                min-h-[370px] flex flex-col
              "
            >
              {/* NAVY HEADER */}
              <div className="bg-[#0C154A] text-white px-6 py-4 flex items-center justify-between">
                <h3 className="text-[20px] font-semibold">{item.name}</h3>

                <Image
                  src="/google.png"
                  alt="Google"
                  width={30}
                  height={30}
                />
              </div>

              {/* STAR ROW */}
              <div className="px-6 pt-4 flex items-center gap-1 text-[#F4B001]">
                {"★★★★★".split("").map((_, idx) => (
                  <span key={idx} className="text-[18px]">★</span>
                ))}
              </div>

              {/* FEEDBACK */}
              <p className="px-6 pb-6 pt-3 text-gray-700 leading-relaxed text-[16px] flex-grow">
                {item.feedback}
              </p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default ClientFeedback;
