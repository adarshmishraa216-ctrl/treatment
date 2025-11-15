"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { FaTimes } from "react-icons/fa";
import { InlineWidget } from "react-calendly";

const FaceliftBenefitsSection = () => {
  const [open, setOpen] = useState(false);

  // Disable body scroll when drawer is open
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "auto";

    return () => (document.body.style.overflow = "auto");
  }, [open]);

  return (
    <>
      <section className="w-full bg-white py-20 px-6 sm:px-10 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* ---------- LEFT IMAGE ---------- */}
          <div className="w-full h-auto rounded-lg overflow-hidden">
            <Image
              src="/thirdimage.webp"
              alt="Facelift procedure at Leeds Private Hospital"
              width={800}
              height={600}
              className="w-full h-auto object-cover rounded-md"
            />
          </div>

          {/* ---------- RIGHT CONTENT ---------- */}
          <div className="text-left">
            <div className="flex items-center gap-4 mb-3">
              <h4 className="text-[#C29150] uppercase tracking-[0.25em] text-[14px]">
                Why Choose Us
              </h4>
              <div className="w-[60px] h-[2px] bg-[#C29150]" />
            </div>

            <h2 className="font-dmserif text-[36px] sm:text-[42px] md:text-[48px] text-[#0D1B2A] mb-6 leading-tight">
              The Benefits of a Facelift <br />
              at Leeds Private Hospital
            </h2>

            <p className="text-gray-700 text-[17px] leading-relaxed mb-6">
              Our surgeons employ advanced techniques that focus on achieving
              natural-looking results. Whether you're looking to address sagging
              skin, loss of volume, or redefine your jawline and neck, the
              benefits include:
            </p>

            <ul className="list-disc list-inside text-gray-800 text-[17px] space-y-3 mb-8">
              <li>A more youthful, contoured facial appearance</li>
              <li>Long-lasting results that align with natural facial structure</li>
              <li>Reduced wrinkles and a smoother complexion</li>
            </ul>

            <p className="text-gray-700 text-[17px] leading-relaxed mb-10">
              We also offer mini facelifts and neck lifts, providing less
              invasive options with faster recovery.
            </p>

            {/* Button that opens Calendly drawer */}
            <button
              onClick={() => setOpen(true)}
              className="text-[#0D1B2A] uppercase tracking-[0.25em] border-b-[2px] border-[#C29150] pb-1 hover:text-[#C29150] transition-all duration-300"
            >
              Get in Touch
            </button>
          </div>
        </div>
      </section>

      {/* ---------- CALENDLY DRAWER ---------- */}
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


      {/* Slide Animation */}
      <style>{`
        @keyframes slideUp {
          from { transform: translateY(100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-slideUp {
          animation: slideUp 0.50s ease-out;
        }
      `}</style>
    </>
  );
};

export default FaceliftBenefitsSection;
