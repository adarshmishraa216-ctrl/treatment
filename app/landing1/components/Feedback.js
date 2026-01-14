"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";

const ClientFeedback = () => {
  const testimonials = [
    {
      name: "Dean",
      feedback:
        "All the advice to make sure I got the best result possible. The whole experience has been great. Thanks again for all your help.",
    },
    {
      name: "Jake",
      feedback:
        "All the medical staff was brilliant and helpful on the day. I highly recommend to anyone that needed to gain their confidence back.",
    },
    {
      name: "Fraser",
      feedback:
        "On the day they were very welcoming, friendly and helpful throughout! The same applies to the aftercare — highly recommend!",
    },
    {
      name: "Sophie",
      feedback:
        "My consultation was professional and caring. The team made me feel completely comfortable throughout my journey.",
    },
    {
      name: "Amelia",
      feedback:
        "Exceptional service from start to finish. The staff were knowledgeable, approachable, and results exceeded my expectations.",
    },
    {
      name: "George",
      feedback:
        "Truly amazing experience. The surgeon and team were outstanding and made everything seamless from consultation to recovery.",
    },
  ];

  return (
    <section className="relative bg-white py-24 px-6 sm:px-10 md:px-16 lg:px-24 overflow-hidden">
      {/* ---------- Background Image ---------- */}
      <div className="absolute inset-0 z-10">
        <img
          src="/feedback-resized.jpg" // optional subtle background image
          alt=""
          className="w-full h-full object-cover opacity-20"
        />
      </div>

      {/* ---------- Heading ---------- */}
      <div className="max-w-6xl mx-auto mb-12 text-left">
        <div className="flex items-center gap-3 mb-2">
          <span className="uppercase text-[#C29150] tracking-[0.25em] text-[13px] font-medium">
            Testimonials
          </span>
          <div className="w-[80px] h-[2px] bg-[#C29150]"></div>
        </div>

        <h2
          className="text-[42px] sm:text-[50px] text-[#0D1B2A] leading-tight"
          style={{
            fontFamily: '"DM Serif Display", serif',
            fontWeight: 400,
          }}
        >
          Client Feedback
        </h2>
      </div>

      {/* ---------- Swiper Slider ---------- */}
      <Swiper
        modules={[Autoplay]}
        spaceBetween={30}
        slidesPerView={1.1}
        breakpoints={{
          768: { slidesPerView: 2.1 },
          1024: { slidesPerView: 3 },
        }}
        loop={true}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        centeredSlides={false}
        className="max-w-7xl mx-auto"
      >
        {testimonials.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="bg-white/90 backdrop-blur-sm border border-[#E6DCCB] shadow-sm rounded-sm p-8 min-h-[220px] relative hover:shadow-md transition-all duration-300">
              {/* Quotation mark */}
              <div className="absolute top-5 right-6 text-[#C29150] text-[28px] font-serif">
                &rdquo;
              </div>

              <h3
                className="text-[20px] font-semibold mb-3 text-[#0D1B2A]"
                style={{ fontFamily: '"DM Serif Display", serif' }}
              >
                {item.name}
              </h3>

              <p className="text-gray-700 text-[15px] leading-relaxed">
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
