"use client";
import { useState, useEffect } from "react";
import { FaCalendarCheck, FaTimes } from "react-icons/fa";
import { InlineWidget } from "react-calendly";

const StickyConsultationButton = () => {
  const [open, setOpen] = useState(false);

  // disable body scroll
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => (document.body.style.overflow = "auto");
  }, [open]);

  return (
    <>
      {/* Sticky Button */}
      <div className="fixed bottom-0 left-0 w-full bg-[#0b1927] text-white text-center py-4 shadow-lg z-50">
        <button
          onClick={() => setOpen(true)}
          className="
            relative flex items-center justify-center gap-2
            bg-[#C29150] hover:bg-[#a6763f]
            text-white font-semibold
            px-8 py-3 rounded-full
            uppercase tracking-wide
            transition-all duration-300 mx-auto
            overflow-hidden shadow-md
          "
        >
          <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
          <FaCalendarCheck className="text-lg relative z-10" />
          <span className="relative z-10">Book Free Consultation</span>
        </button>
      </div>

      {/* Bottom Drawer */}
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
        p-2 overflow-hidden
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
                  height: "90vh",
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Drawer Slide Animation */}
      <style>{`
        @keyframes slideUp {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
        .animate-slideUp {
          animation: slideUp 0.35s ease-out;
        }
      `}</style>
    </>
  );
};

export default StickyConsultationButton;
