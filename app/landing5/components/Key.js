"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { FaTimes } from "react-icons/fa";
import { InlineWidget } from "react-calendly";

const FacilitySection = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
    return () => (document.body.style.overflow = "auto");
  }, [open]);

  return (
    <>
      {/* MAIN SECTION */}
      <section className="relative bg-[#F8F9FB] py-24 px-6 sm:px-10 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

          {/* LEFT SIDE - IMAGE + FLOATING MAP */}
          <div className="relative w-full">
            <div className="w-full h-[380px] sm:h-[450px] rounded-xl overflow-hidden shadow-lg">
              <Image
                src="/5key-image.webp"
                alt="Leeds Private Hospital"
                width={1000}
                height={650}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Floating Map */}
            <div className="absolute -bottom-10 left-6 w-[260px] h-[180px] sm:w-[300px] sm:h-[200px] shadow-xl border border-gray-300 rounded-xl overflow-hidden bg-white z-30">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2964.7966948536967!2d-1.4766322!3d53.8420368!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48795c04a5837625%3A0x498a1aae6d4bf827!2sThe%20Hair%20Dr!5e0!3m2!1sen!2suk!4v1700000000000!5m2!1sen!2suk"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </div>

          {/* RIGHT SIDE TEXT */}
          <div className="text-left mt-16 md:mt-0">
            <p className="text-[#40C1EC] uppercase tracking-[0.25em] text-[14px] mb-2">
              Where Are We?
            </p>

            <h2
              className="text-[34px] sm:text-[46px] text-[#0D1B2A] leading-tight mb-6"
              style={{ fontFamily: '"DM Serif Display", serif' }}
            >
              A State Of The Art Facility
            </h2>

            <p className="text-gray-700 text-[17px] leading-relaxed mb-6">
              We treat you to an experience that’s second-to-none in an environment
              where comfort and luxury meets clinical excellence.
            </p>

            <p className="text-gray-700 text-[17px] leading-relaxed mb-10">
              Just outside of Leeds city centre and with free parking, we’re confident
              that we have everything needed to make your visit exceptional.
            </p>

            {/* CTA BUTTON – opens Calendly */}
            <button
              onClick={() => setOpen(true)}
              className="
                px-10 py-3 rounded-full border-2 border-[#40C1EC]
                text-[#0D1B2A] font-semibold tracking-[0.1em] uppercase
                transition-all duration-300 hover:bg-[#40C1EC] hover:text-white
              "
            >
              Get In Touch Today
            </button>
          </div>

        </div>
      </section>

      {/* ========= CALENDLY DRAWER (Remembered Version) ========= */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-end z-[9999999]"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full sm:max-w-[1100px] h-[95vh] bg-white rounded-t-[28px] shadow-[0_-8px_30px_rgba(0,0,0,0.45)] p-4 overflow-hidden animate-slideUp"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <div className="flex justify-between items-center mb-2 px-1">
              <button
                onClick={() => setOpen(false)}
                className="text-[#0D1B2A] text-xl p-2 rounded-full hover:bg-black/5"
              >
                <FaTimes />
              </button>
            </div>

            {/* Calendly Widget */}
            <div className="rounded-xl overflow-hidden">
              <InlineWidget
                url="https://calendly.com/leedsprivatehospital-info/phone-video-consultation"
                styles={{ height: "90vh" }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Animation */}
      <style>{`
        @keyframes slideUp {
          from { transform: translateY(100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-slideUp {
          animation: slideUp 0.45s ease-out;
        }
      `}</style>
    </>
  );
};

export default FacilitySection;
