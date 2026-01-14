"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { FaTimes } from "react-icons/fa";
import { InlineWidget } from "react-calendly";

export default function FaceRejuvenationSection() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
    return () => (document.body.style.overflow = "auto");
  }, [open]);

  return (
    <>
      {/* MAIN SECTION */}
      <section className="w-full bg-white py-20 px-6 sm:px-10 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* LEFT TEXT */}
          <div className="text-left order-2 md:order-1">
            <div className="flex items-center gap-4 mb-3">
              <h4 className="text-[#3FC0EB] uppercase tracking-[0.25em] text-[14px]">
                You’re in safe hands
              </h4>
              <div className="w-[60px] h-[2px] bg-[#3FC0EB]" />
            </div>

            <h2 className="font-dmserif text-[36px] sm:text-[42px] md:text-[48px] text-[#0D1B2A] mb-10 leading-tight">
              About the Surgeon
            </h2>

            <p className="text-gray-700 text-[17px] leading-relaxed mb-6">
              Dr Arshad FRCS is the lead surgeon at the CQC registered Hair Dr Clinic.
              With a background in reconstructive and facial plastic surgery,
              he brings exceptional precision, aesthetic skill, and experience
              in hair restoration.
            </p>

            {/* OPEN POPUP BUTTON */}
            <button
              onClick={() => setOpen(true)}
              className="
                px-8 py-3 rounded-full border-2 border-[#40C1EC]
                text-[#0D1B2A] font-semibold tracking-[0.12em] uppercase
                transition-all duration-300 hover:bg-[#40C1EC] hover:text-white
              "
            >
              Free Consultation
            </button>
          </div>

          {/* RIGHT IMAGE */}
          <div className="order-1 md:order-2 w-full h-auto rounded-lg overflow-hidden">
            <Image
              src="/5image-afterfacelift.webp"
              alt="Face Rejuvenation and Contouring"
              width={800}
              height={800}
              className="w-full h-auto object-cover rounded-md"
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
            {/* CLOSE BUTTON */}
            <div className="flex justify-between items-center mb-2 px-1">
              <button
                onClick={() => setOpen(false)}
                className="text-[#0D1B2A] text-xl p-2 rounded-full hover:bg-black/5"
              >
                <FaTimes />
              </button>
            </div>

            {/* CALENDLY WIDGET */}
            <div className="rounded-xl overflow-hidden h-full">
              <InlineWidget
                url="https://calendly.com/leedsprivatehospital-info/phone-video-consultation"
                styles={{ height: "100%" }}
              />
            </div>
          </div>
        </div>
      )}

      {/* ========== ANIMATION ========== */}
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
}
