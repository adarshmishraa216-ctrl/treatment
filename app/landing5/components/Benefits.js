"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { FaTimes } from "react-icons/fa";
import { InlineWidget } from "react-calendly";

const FaceliftBenefitsSection = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
    return () => (document.body.style.overflow = "auto");
  }, [open]);

  return (
    <>
      <section className="w-full bg-white py-20 px-6 sm:px-10 md:px-16 lg:px-24">
        {/* ======= GRID LAYOUT ======= */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* ================= LEFT TEXT SIDE ================= */}
          <div className="text-left">
            <h2
              className="font-dmserif text-[36px] sm:text-[42px] md:text-[48px] 
              text-[#1B1F53] mb-8 leading-tight"
            >
              After The Procedure
            </h2>

            <p className="text-gray-800 text-[17px] leading-relaxed mb-8 max-w-lg">
              Moderate pain and discomfort can be expected from 3 to 5 days.
              Patients can go back to their normal daily activities after 1 to 2
              weeks, but should avoid activities or exercise for 6 weeks
              including contact sports.
            </p>

            <p className="text-gray-800 text-[17px] leading-relaxed mb-10 max-w-lg">
              Patients may have up to 2 weeks off from work. 6 weeks off from
              doing any exercise. Patients should sleep at a 45-degree angle for
              2 weeks. A full recovery can take 6 to 12 weeks. It’s best to
              speak to your surgeon Dr Arshad who will be able to advise you
              accordingly.
            </p>

            <button
              onClick={() => setOpen(true)}
              className="mt-4 px-6 py-3 border-2 border-[#1B1F53] text-[#1B1F53] rounded-full
              font-medium hover:bg-[#40C1EC] hover:text-white transition-all duration-300"
            >
              GET IN TOUCH TODAY
            </button>
          </div>

          {/* ================= RIGHT IMAGE SIDE ================= */}
          <div className="w-full h-auto rounded-xl overflow-hidden">
            <Image
              src="/555imagebenifit.webp"
              alt="After procedure"
              width={900}
              height={700}
              className="w-full h-auto object-cover rounded-xl shadow-md"
            />
          </div>
        </div>
      </section>

      {/* ================= CALENDLY DRAWER ================= */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-end z-[9999999]"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full sm:max-w-[1100px] h-[95vh] bg-white rounded-t-[28px] shadow-[0_-8px_30px_rgba(0,0,0,0.45)] p-4 overflow-hidden animate-slideUp"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-2 px-1">
              <button
                onClick={() => setOpen(false)}
                className="text-[#0D1B2A] text-xl p-2 rounded-full hover:bg-black/5"
              >
                <FaTimes />
              </button>
            </div>

            <div className="rounded-xl overflow-hidden">
              <InlineWidget
                url="https://calendly.com/leedsprivatehospital-info/phone-video-consultation"
                styles={{ height: "90vh" }}
              />
            </div>
          </div>
        </div>
      )}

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

export default FaceliftBenefitsSection;
