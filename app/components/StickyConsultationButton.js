"use client";

import { useEffect, useState } from "react";

const StickyConsultationButton = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  // ---------- Scroll Function with Perfect Offset ----------
  const scrollToConsultation = () => {
    const section = document.getElementById("consultation-section");
    if (section) {
      const offset = 120; // Adjust to match your sticky button height
      const elementPosition = section.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  // ---------- Scroll Listener to Show/Hide on Scroll ----------
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Hide when scrolling up, show when scrolling down
      if (currentScrollY > lastScrollY) {
        setIsVisible(true); // scrolling down → show
      } else {
        setIsVisible(false); // scrolling up → hide
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <div
      className={`
        fixed left-0 w-full
        bg-[#C29150] text-white text-center font-semibold
        py-3 sm:py-4
        shadow-[0_-4px_12px_rgba(0,0,0,0.25)]
        z-[99999] backdrop-blur-md
        transition-transform duration-500 ease-in-out
        ${isVisible ? "translate-y-0 bottom-0" : "translate-y-full bottom-[-100px]"}
      `}
    >
      <button
        onClick={scrollToConsultation}
        className="
          w-full sm:w-auto px-8 py-2
          text-[15px] sm:text-[16px]
          uppercase tracking-wide
          bg-[#C29150] hover:bg-[#a6763f]
          transition-all duration-300
          font-semibold
        "
      >
        BOOK FREE CONSULTATION
      </button>
    </div>
  );
};

export default StickyConsultationButton;
