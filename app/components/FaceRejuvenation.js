"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { FaTimes } from "react-icons/fa";
import { InlineWidget } from "react-calendly";

const FaceRejuvenationSection = () => {
  const [open, setOpen] = useState(false);

  // Disable scroll when drawer is open
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "auto";

    return () => (document.body.style.overflow = "auto");
  }, [open]);

  return (
    <>
      <section className="w-full bg-white py-20 px-6 sm:px-10 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* ---------- LEFT CONTENT ---------- */}
          <div className="text-left order-2 md:order-1">
            <div className="flex items-center gap-4 mb-3">
              <h4 className="text-[#C29150] uppercase tracking-[0.25em] text-[14px]">
                The Procedure
              </h4>
              <div className="w-[60px] h-[2px] bg-[#C29150]"></div>
            </div>

            <h2 className="font-dmserif text-[36px] sm:text-[42px] md:text-[48px] text-[#0D1B2A] mb-6 leading-tight">
              Face Rejuvenation & Contouring
            </h2>

            <p className="text-gray-700 text-[17px] leading-relaxed mb-6">
              As we reach our 40s and 50s, facial rejuvenation and contouring can
              help restore youthful vitality by reducing the appearance of lines,
              wrinkles, and sagging skin.
            </p>

            <h3 className="text-[#0D1B2A] font-semibold text-[20px] mb-3">
              The Procedure
            </h3>

            <p className="text-gray-700 text-[17px] leading-relaxed mb-6">
              Each facelift is customised to the individual, involving small,
              discreet incisions around the hairline or behind the ears.
            </p>

            <p className="text-gray-700 text-[17px] leading-relaxed mb-10">
              For more comprehensive rejuvenation, facelifts can be combined with
              other treatments such as eyelid surgery or skin resurfacing.
            </p>

            {/* Button */}
            <button
              onClick={() => setOpen(true)}
              className="text-[#0D1B2A] uppercase tracking-[0.25em] border-b-[2px] border-[#C29150] pb-1 hover:text-[#C29150] transition-all duration-300"
            >
              Get in Touch
            </button>
          </div>

          {/* ---------- RIGHT IMAGE ---------- */}
          <div className="order-1 md:order-2 w-full h-auto rounded-lg overflow-hidden">
            <Image
              src="/secondimage.webp"
              alt="Face Rejuvenation and Contouring"
              width={800}
              height={600}
              className="w-full h-auto object-cover rounded-md"
            />
          </div>
        </div>
      </section>

      {/* ---------- Calendly Drawer ---------- */}
      {open && (
  <div
    className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-end z-[9999999]"
    onClick={() => setOpen(false)}
  >
    <div
      className="
        w-full 
        sm:max-w-[800px]   /* DESKTOP WIDTH REDUCED */
        h-[100vh] 
        bg-white 
        rounded-t-[28px]
        shadow-[0_-8px_30px_rgba(0,0,0,0.45)]
        p-4 overflow-hidden
        animate-slideUp
      "
      onClick={(e) => e.stopPropagation()}
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-2 px-1">
        <h2 className="text-lg font-semibold text-[#0D1B2A]">
          Book Consultation
        </h2>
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
          url="https://calendly.com/adarshmishraa216/30min"
          styles={{
            height: "80vh",
          }}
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
          animation: slideUp 0.35s ease-out;
        }
      `}</style>
    </>
  );
};

export default FaceRejuvenationSection;
