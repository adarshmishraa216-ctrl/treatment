"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { FaCheckCircle, FaTimes } from "react-icons/fa";
import { InlineWidget } from "react-calendly";

const FaceRejuvenationSection = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "auto";
    return () => (document.body.style.overflow = "auto");
  }, [open]);

  return (
    <>
      <section className="w-full bg-white py-20 px-6 sm:px-10 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="text-left order-2 md:order-1">
            <div className="flex items-center gap-4 mb-3">
              <h4 className="text-[#C29150] uppercase tracking-[0.25em] text-[14px]">Eyelid Reduction</h4>
              <div className="w-[60px] h-[2px] bg-[#C29150]"></div>
            </div>
            <h2 className="font-dmserif text-[36px] sm:text-[42px] md:text-[48px] text-[#0D1B2A] mb-6 leading-tight">Lower Blepharoplasty Surgery</h2>
            <p className="text-gray-700 text-[17px] leading-relaxed mb-6">Lower blepharoplasty reduces under-eye bags, puffiness, and wrinkles by removing or repositioning fat and tightening the skin for a smoother, more youthful look. </p>
            
            <p className="text-gray-700 text-[17px] leading-relaxed mb-6">We make incisions along the eyelash line or inside the lower lid (transconjunctival approach), ensuring minimal scarring. </p>

            <p className="text-gray-700 text-[17px] leading-relaxed mb-6">For patients with hollowing under the eyes, fat transfer may be used to restore volume to the tear trough and enhance overall appearance. </p>
           
            <button onClick={() => setOpen(true)} className="text-[#0D1B2A] uppercase tracking-[0.25em] border-b-[2px] border-[#C29150] pb-1 hover:text-[#C29150] transition-all duration-300">Get in Touch</button>
          </div>
          <div className="order-1 md:order-2 w-full h-auto rounded-lg overflow-hidden">
            <Image src="/2facerejuvanation.webp" alt="Face Rejuvenation and Contouring" width={800} height={600} className="w-full h-auto object-cover rounded-md" />
          </div>
        </div>
      </section>

      {open && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-end z-[9999999]" onClick={() => setOpen(false)}>
          <div className="w-full sm:max-w-[1100px] h-[95vh] bg-white rounded-t-[28px] shadow-[0_-8px_30px_rgba(0,0,0,0.45)] p-4 overflow-hidden animate-slideUp" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-2 px-1">
              <button onClick={() => setOpen(false)} className="text-[#0D1B2A] text-xl p-2 rounded-full hover:bg_black/5"><FaTimes /></button>
            </div>
            <div className="rounded-xl overflow-hidden">
              <InlineWidget url="https://calendly.com/leedsprivatehospital-info/phone-video-consultation" styles={{ height: "90vh" }} />
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slideUp { from { transform: translateY(100%); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        .animate-slideUp { animation: slideUp 0.35s ease_out; }
      `}</style>
    </>
  );
};

export default FaceRejuvenationSection;