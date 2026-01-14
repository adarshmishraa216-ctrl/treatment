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
    // Cleanup function to ensure body overflow is reset when the component unmounts
    return () => (document.body.style.overflow = "auto"); 
  }, [open]);

  return (
    <>
      {/* CORRECTION 1: Changed 'bg-#F2EFE1' to the correct Tailwind syntax 'bg-[#F2EFE1]' 
      */}
      <section className="w-full bg-[#F2EFE1] py-20 px-6 sm:px-10 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="text-left order-2 md:order-1">
            <div className="flex items-center gap-4 mb-3">
              <h4 className="text-[#C29150] uppercase tracking-[0.25em] text-[14px]">Forehead reduction</h4>
              <div className="w-[60px] h-[2px] bg-[#C29150]"></div>
            </div>
            <h2 className="font-dmserif text-[36px] sm:text-[42px] md:text-[48px] text-[#0D1B2A] mb-6 leading-tight">Benefits of Forehead Reduction Surgery</h2>
            <p className="text-gray-700 text-[17px] leading-relaxed mb-6">Forehead reduction surgery offers many advantages: </p>
            
           
            
            {/* CORRECTION 2: Removed <li> tags from being direct children of <p> and made them part of the main div flow.
              (Note: For accessibility/semantic HTML, these should ideally be wrapped in a <ul> or <ol>).
            */}
            <div className="space-y-5">
              <div className="flex items-start gap-3"><FaCheckCircle className="text-[#C29150] text-lg mt-[4px]" />Improved Facial Proportions: Reduces the size of the forehead for a balanced and symmetrical</div>
              <div className="flex items-start gap-3"><FaCheckCircle className="text-[#C29150] text-lg mt-[4px]" />Boosted Confidence: Restores self-esteem by addressing concerns about hairline position.</div>
              <div className="flex items-start gap-3"><FaCheckCircle className="text-[#C29150] text-lg mt-[4px]" /> Customisable Results: Tailored to your unique anatomy and aesthetic goals.</div>
              <div className="flex items-start gap-3"><FaCheckCircle className="text-[#C29150] text-lg mt-[4px] scale-130" /> Natural Outcomes: Expert techniques ensure scars are discreet and results blend seamlessly with your natural hairline.</div>
            </div>

            <button 
              onClick={() => setOpen(true)} 
              className="mt-6 text-[#0D1B2A] uppercase tracking-[0.25em] border-b-[2px] border-[#C29150] pb-1 hover:text-[#C29150] transition-all duration-300"
            >
              Forehead reduction

            </button>
          </div>
          <div className="order-1 md:order-2 w-full h-auto rounded-lg overflow-hidden">
            <Image 
              src="/4rejuvention.webp" 
              alt="Face Rejuvenation and Contouring" 
              width={800} 
              height={800} 
              className="w-full h-auto object-cover rounded-md" 
            />
          </div>
        </div>
      </section>

      {open && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-end z-[9999999]" 
          onClick={() => setOpen(false)}
        >
          {/* CORRECTION 3 & 4: Fixed typo 'justify-center' to 'justify-center' 
            and 'hover:bg_black/5' to 'hover:bg-black/5' 
          */}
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

      <style jsx global>{`
        @keyframes slideUp { 
          from { 
            transform: translateY(100%); 
            opacity: 0; 
          } 
          to { 
            transform: translateY(0); 
            opacity: 1; 
          } 
        }
        /* CORRECTION 5: Fixed typo 'ease_out' to 'ease-out' */
        .animate-slideUp { 
          animation: slideUp 0.35s ease-out; 
        }
      `}</style>
    </>
  );
};

export default FaceRejuvenationSection;