"use client";

const StickyConsultationButton = () => {
  return (
    <div
      className="
        fixed bottom-0 left-0 w-full z-[9999]
        bg-[#C29150] text-white text-center font-semibold
        py-2 sm:py-3
        shadow-[0_-2px_10px_rgba(0,0,0,0.15)]
      "
    >
      <button
        className="
          w-full sm:w-auto px-6 py-1
          text-[14px] sm:text-[16px]
          uppercase tracking-wide
          bg-[#C29150] hover:bg-[#a6763f]
          transition-all duration-300
        "
      >
        BOOK FREE CONSULTATION
      </button>
    </div>
  );
};

export default StickyConsultationButton;
