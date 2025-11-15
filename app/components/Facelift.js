"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { FaCheckCircle, FaTimes } from "react-icons/fa";
import { InlineWidget } from "react-calendly";

const FaceliftIntro = () => {
  const [open, setOpen] = useState(false);

  // Disable scroll when drawer opens
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "auto";

    return () => (document.body.style.overflow = "auto");
  }, [open]);

  return (
    <>
      <section className="w-full bg-white py-16 px-6 sm:px-10 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* ---------- LEFT: IMAGE ---------- */}
          <div className="w-full h-auto rounded-lg overflow-hidden">
            <Image
              src="/first-image.webp"
              alt="Facelift patient"
              width={800}
              height={600}
              className="w-full h-auto object-cover rounded-md"
            />
          </div>

          {/* ---------- RIGHT: TEXT CONTENT ---------- */}
          <div className="text-left">
            {/* Small Copper Title */}
            <div className="flex items-center gap-4 mb-3">
              <h4 className="text-[#C29150] uppercase tracking-[0.25em] text-[14px]">
                The Procedure
              </h4>
              <div className="w-[60px] h-[2px] bg-[#C29150]"></div>
            </div>

            {/* Main Heading */}
            <h2 className="font-dmserif text-[36px] sm:text-[42px] md:text-[48px] text-[#0D1B2A] mb-6">
              What is a Facelift?
            </h2>

            {/* Paragraph */}
            <p className="text-gray-700 text-[17px] leading-relaxed mb-6">
              A facelift, also known as rhytidectomy, is a cosmetic surgical
              procedure designed to reduce the visible signs of ageing.
            </p>

            {/* Bullet List */}
            <ul className="text-gray-800 text-[17px] space-y-3 mb-8">
              <li className="flex items-start gap-3">
                <FaCheckCircle className="text-[#C29150] text-lg mt-[4px]" />
                Loose, sagging skin
              </li>
              <li className="flex items-start gap-3">
                <FaCheckCircle className="text-[#C29150] text-lg mt-[4px]" />
                Wrinkles and deep creases
              </li>
              <li className="flex items-start gap-3">
                <FaCheckCircle className="text-[#C29150] text-lg mt-[4px]" />
                Loss of jawline definition
              </li>
              <li className="flex items-start gap-3">
                <FaCheckCircle className="text-[#C29150] text-lg mt-[4px]" />
                Neck banding or “turkey neck”
              </li>
            </ul>

            {/* Drawer Trigger Button */}
            <button
              onClick={() => setOpen(true)}
              className="text-[#0D1B2A] uppercase tracking-[0.25em] border-b-[2px] border-[#C29150] pb-1 hover:text-[#C29150] transition-all duration-300"
            >
              Get in Touch
            </button>
          </div>
        </div>
      </section>

      {/* ---------- BOTTOM DRAWER ---------- */}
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

export default FaceliftIntro;
