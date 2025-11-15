"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { FaTimes } from "react-icons/fa";
import { InlineWidget } from "react-calendly";

const AboutSurgeon = () => {
  const [open, setOpen] = useState(false);

  // Disable scroll when drawer opens
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "auto";
    return () => (document.body.style.overflow = "auto");
  }, [open]);

  return (
    <>
      <section className="bg-white py-24 px-6 sm:px-10 md:px-16 lg:px-24">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">
          {/* ---------- Left: Surgeon Image ---------- */}
          <div className="flex-shrink-0 flex justify-center md:justify-start">
            <div className="relative w-[300px] h-[300px] rounded-full overflow-hidden border border-[#C29150]">
              <Image
                src="/Dr-Arshad-Img.png.webp"
                alt="Dr Arshad"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* ---------- Right: Text Content ---------- */}
          <div className="flex-1 text-[#0D1B2A] md:pl-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="uppercase text-[#C29150] tracking-[0.25em] text-[13px] font-medium">
                Experts You Can Trust
              </span>
              <div className="w-[70px] h-[1px] bg-[#C29150]"></div>
            </div>

            <h2
              className="text-[42px] sm:text-[50px] leading-tight mb-6"
              style={{ fontFamily: '"DM Serif Display", serif' }}
            >
              About Your Surgeon
            </h2>

            <h3 className="text-[26px] font-bold mb-1">Dr Arshad</h3>
            <h4 className="text-[18px] font-semibold mb-3 text-[#0D1B2A]">
              MBChB, MRCS, DO-HNS, FRCS (ORL-HNS)
            </h4>
            <p className="text-[16px] font-semibold mb-4 text-[#0D1B2A]">
              Consultant ENT/Facial Plastic Surgeon & Clinical Director
            </p>

            <p className="text-gray-700 text-[16px] leading-relaxed mb-8 max-w-2xl">
              Mr Arshad graduated from the University of Leeds in 2007 and is a
              Fellow of the Royal College of Surgeons of England. He is a highly
              sought-after, award-winning surgeon with a special interest in
              cosmetic surgery of the head and neck region.
            </p>

            <div className="flex items-center gap-6 mb-10">
              <Image
                src="/top-doctors-logo.png.webp"
                alt="Top Doctors"
                width={130}
                height={50}
                className="object-contain"
              />
              <Image
                src="/doctify-logo-768x200.png.webp"
                alt="Doctify"
                width={110}
                height={50}
                className="object-contain"
              />
            </div>

            {/* ---------- Button (opens drawer) ---------- */}
            <button
              onClick={() => setOpen(true)}
              className="uppercase tracking-[0.25em] text-[15px] font-medium text-[#0D1B2A] hover:text-[#C29150] border-b-2 border-[#C29150] pb-1 transition-all"
            >
              Book Consultation
            </button>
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

      {/* Slide-up Animation */}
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

export default AboutSurgeon;
