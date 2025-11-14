"use client";
import { useState, useEffect } from "react";
import { FaCalendarCheck } from "react-icons/fa";
import { PopupModal } from "react-calendly";

const StickyConsultationButton = () => {
  const [open, setOpen] = useState(false);
  const [rootElement, setRootElement] = useState(null);

  // Needed for Calendly to work in Next.js
  useEffect(() => {
    if (typeof document !== "undefined") {
      setRootElement(document.body);
    }
  }, []);

  // ⭐ Disable background scroll when popup opens
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";   // disable scroll
    } else {
      document.body.style.overflow = "auto";     // enable scroll
    }

    // Cleanup on unmount
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [open]);

  const openCalendly = () => {
    setOpen(true);
  };

  return (
    <>
      {/* Sticky Button */}
      <div
        className="
          fixed bottom-0 left-0 w-full
          bg-[#0b1927] text-white text-center
          py-4 shadow-lg z-50
        "
      >
        <button
          onClick={openCalendly}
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

      {/* Calendly Popup Modal */}
      {open && rootElement && (
        <div className="z-[999999999] relative">
          <PopupModal
            url="https://calendly.com/adarshmishraa216/30min"
            rootElement={rootElement}
            open={open}
            onModalClose={() => setOpen(false)}
            branding={false}
          />
        </div>
      )}
    </>
  );
};

export default StickyConsultationButton;
