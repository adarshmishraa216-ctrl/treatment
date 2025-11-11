"use client";
import React from "react";
import {
  FaClock,
  FaStar,
  FaAward,
  FaBuilding,
  FaDesktop,
} from "react-icons/fa";

const Page = () => {
  // -------- Scroll Function with Offset (for smooth scroll under navbar) --------
  const scrollToConsultation = () => {
    const section = document.getElementById("consultation-section");
    if (section) {
      const offset = 100; // adjust based on navbar height
      const position = section.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: position, behavior: "smooth" });
    }
  };

  return (
    <section className="relative z-10 w-full overflow-visible">
      {/* ==================== Video Section ==================== */}
      <div className="relative h-[90vh] w-full">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover"
        >
          <source src="/face-video-main.mp4" type="video/mp4" />
        </video>

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/20"></div>

        {/* Hero Content */}
        <div className="relative z-20 flex flex-col justify-center items-start h-full max-w-4xl px-6 sm:px-10 text-white">
          {/* Title */}
          <div className="flex items-center gap-4 mb-4">
            <h4 className="text-[#C29150] uppercase tracking-[0.25em] text-sm sm:text-base">
              FACELIFT
            </h4>
            <div className="w-[80px] h-[2px] bg-[#C29150]"></div>
          </div>

          {/* Main Heading */}
          <h1 className="font-dmserif text-[44px] sm:text-[60px] font-bold leading-[1.1] text-white mb-6">
            Facelift Surgery at Leeds <br /> Private Hospital
          </h1>

          {/* Paragraph */}
          <p className="text-base sm:text-lg text-white/90 mb-6 max-w-2xl leading-relaxed">
            Welcome to Leeds Private Hospital, where we specialise in advanced
            facelift and neck lift surgeries to help restore your youthful
            appearance.
          </p>

          {/* Icon Row */}
          <div className="flex items-center gap-3 mb-10">
            <FaDesktop className="text-[#C29150] text-xl" />
            <span className="text-white text-base sm:text-lg">
              Virtual and in-person consultations
            </span>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-start gap-3">
            <button
              onClick={scrollToConsultation}
              className="btn-primary text-sm uppercase tracking-[0.15em]"
            >
              Book Consultation
            </button>
            <button
              onClick={scrollToConsultation} // ✅ Learn More now scrolls too
              className="btn-secondary text-sm uppercase tracking-[0.15em]"
            >
              Learn More
            </button>
          </div>
        </div>
      </div>

      {/* ==================== White Section (Spacer) ==================== */}
      <div className="bg-white h-[120px] sm:h-[100px] md:h-[120px] relative z-10"></div>

      {/* ==================== Floating Info Box (Mobile) ==================== */}
      <div
        className="
          sm:hidden 
          absolute left-1/2 transform -translate-x-1/2 
          bg-[#0D1B2A] text-white 
          py-8 px-6 
          w-[92%]
          rounded-md flex flex-col items-center gap-5 
          shadow-lg border border-[#13263D]
          z-[100]
          bottom-[-60px]
        "
      >
        <div className="flex flex-col items-center gap-3 text-center text-[14px]">
          <FaClock className="text-[#C29150] text-lg" />
          <span>Out of hours aftercare</span>
        </div>
        <div className="flex flex-col items-center gap-3 text-center text-[14px]">
          <FaStar className="text-[#C29150] text-lg" />
          <span>5 star rated hospital</span>
        </div>
        <div className="flex flex-col items-center gap-3 text-center text-[14px]">
          <FaAward className="text-[#C29150] text-lg" />
          <span>Award winning surgical team</span>
        </div>
        <div className="flex flex-col items-center gap-3 text-center text-[14px]">
          <FaBuilding className="text-[#C29150] text-lg" />
          <span>State of the art facilities</span>
        </div>
      </div>

      {/* ==================== Floating Info Box + FORM (Desktop) ==================== */}
      <div
        className="
          hidden sm:flex 
          absolute left-1/2 transform translate-x-20 -translate-y-[85%]
          bg-[#0D1B2A] text-white 
          py-10 px-8 
          w-[60%] lg:w-[40%]
          rounded-md justify-between items-start 
          shadow-2xl border border-[#13263D]
          z-[100]
          bottom-[-80px]
        "
      >
        {/* Info Boxes in a single vertical column */}
        <div className="flex flex-col gap-4 pr-8">
          <div className="flex items-center gap-3 text-[15px]">
            <FaClock className="text-[#C29150] text-xl" />
            <span>Out of hours aftercare</span>
          </div>
          <div className="flex items-center gap-3 text-[15px]">
            <FaStar className="text-[#C29150] text-xl" />
            <span>5 star rated hospital</span>
          </div>
          <div className="flex items-center gap-3 text-[15px]">
            <FaAward className="text-[#C29150] text-xl" />
            <span>Award winning surgical team</span>
          </div>
          <div className="flex items-center gap-3 text-[15px]">
            <FaBuilding className="text-[#C29150] text-xl" />
            <span>State of the art facilities</span>
          </div>
        </div>

        {/* Contact Form (Slimmer Width) */}
        <form className="bg-white text-[#0D1B2A] rounded-lg p-3 w-[260px] flex flex-col gap-2 shadow-lg">
          <h3 className="text-[#C29150] font-semibold text-[16px] mb-1 uppercase tracking-wide text-center">
            Book Consultation
          </h3>

          <input
            type="text"
            placeholder="Full Name"
            className="border border-gray-300 rounded-md px-3 py-1.5 text-[13px] focus:outline-none focus:border-[#C29150]"
          />
          <input
            type="email"
            placeholder="Email"
            className="border border-gray-300 rounded-md px-3 py-1.5 text-[13px] focus:outline-none focus:border-[#C29150]"
          />
          <input
            type="tel"
            placeholder="Phone Number"
            className="border border-gray-300 rounded-md px-3 py-1.5 text-[13px] focus:outline-none focus:border-[#C29150]"
          />
          <textarea
            placeholder="Message / Treatment Interest"
            rows={2}
            className="border border-gray-300 rounded-md px-3 py-1.5 text-[13px] focus:outline-none focus:border-[#C29150]"
          />

          <button
            type="submit"
            className="bg-[#C29150] hover:bg-[#a6763f] text-white text-[13px] font-semibold py-2 rounded-md transition-all duration-300"
          >
            BOOK NOW
          </button>
        </form>
      </div>
    </section>
  );
};

export default Page;
