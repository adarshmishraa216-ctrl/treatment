"use client";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { FaCalendarCheck, FaTimes } from "react-icons/fa";
import { InlineWidget } from "react-calendly";

const StickyConsultationButton = () => {
  const [open, setOpen] = useState(false);

  // Disable scroll when drawer opens
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
    return () => (document.body.style.overflow = "auto");
  }, [open]);

  const pathname = usePathname();

  
  if (pathname === "/") {
    return null;
  }

  // apply same style for landing5 and landing6
  const isLanding5or6 =
    pathname?.startsWith("/landing5") || pathname?.startsWith("/landing6");

  const buttonStyle = {
    backgroundColor: isLanding5or6 ? "#40C1EC" : "#C29150",
  };

  return (
    <>
      <div className="fixed bottom-0 left-0 w-full bg-[#0b1927] text-white text-center py-4 shadow-lg z-50">
        <button
          onClick={() => setOpen(true)}
          className="relative flex items-center justify-center gap-2 text-white font-semibold px-8 py-3 rounded-full uppercase tracking-wide transition-all duration-300 mx-auto hover:opacity-90 overflow-hidden shadow-md"
          style={buttonStyle}
        >
          <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
          <FaCalendarCheck className="text-lg relative z-10" />
          <span className="relative z-10">Book Free Consultation</span>
        </button>
      </div>

      {open && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-end z-[9999999]"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full sm:max-w-[1100px] h-[95vh] bg-white rounded-t-[28px] shadow-[0_-8px_30px_rgba(0,0,0,0.45)] p-0 overflow-hidden animate-slideUp"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-end items-center mb-0 px-1">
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
        .animate-slideUp { animation: slideUp 0.35s ease-out; }

        @keyframes shimmer { 
          0% { transform: translateX(-100%); } 
          100% { transform: translateX(100%); } 
        }
      `}</style>
    </>
  );
};

export default StickyConsultationButton;
