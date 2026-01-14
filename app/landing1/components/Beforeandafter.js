"use client";

import Image from "next/image";
import { FaArrowsAltH } from "react-icons/fa";
import { useState, useRef } from "react";

// =============================
//   SINGLE BEFORE–AFTER SLIDER
// =============================
const BeforeAfterSlider = ({ before, after }) => {
  const [pos, setPos] = useState(50); // Divider position
  const dragging = useRef(false);
  const containerRef = useRef(null);

  // Start dragging (disable page scroll)
  const startDrag = () => {
    dragging.current = true;
    document.body.style.touchAction = "none"; // 🛑 Prevent page scrolling on mobile
  };

  // Stop dragging (re-enable page scroll)
  const stopDrag = () => {
    dragging.current = false;
    document.body.style.touchAction = "auto"; // ✅ Restore normal scrolling
  };

  // Move divider
  const handleMove = (e) => {
    if (!dragging.current) return;

    const bounds = containerRef.current.getBoundingClientRect();
    const percentage = ((e.clientX - bounds.left) / bounds.width) * 100;

    if (percentage > 5 && percentage < 95) {
      setPos(percentage);
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative bg-white rounded-xl overflow-hidden shadow-lg select-none"
      onMouseMove={handleMove}
      onMouseUp={stopDrag}
      onMouseLeave={stopDrag}
      onTouchMove={(e) => handleMove(e.touches[0])}
      onTouchEnd={stopDrag}
    >
      {/* FIXED HEIGHT */}
      <div className="relative w-full h-[380px] sm:h-[420px]">

        {/* AFTER IMAGE - FULL STATIC */}
        <Image
          src={after}
          alt="After"
          fill
          className="object-cover pointer-events-none"
          draggable={false}
        />

        {/* BEFORE IMAGE - REVEALED USING CLIP-PATH */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            clipPath: `inset(0 ${100 - pos}% 0 0)`,
          }}
        >
          <Image
            src={before}
            alt="Before"
            fill
            className="object-cover pointer-events-none"
            draggable={false}
          />
        </div>

        {/* CENTER DIVIDER LINE */}
        <div
          className="absolute top-0 h-full w-[2px] bg-white z-30 pointer-events-none"
          style={{ left: `${pos}%` }}
        ></div>

        {/* DRAG HANDLE */}
        <div
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2
                     w-10 h-10 sm:w-12 sm:h-12 bg-white/80 backdrop-blur-sm
                     border border-white shadow-md rounded-full flex justify-center
                     items-center cursor-col-resize z-40"
          style={{ left: `${pos}%` }}
          onMouseDown={startDrag}
          onTouchStart={startDrag}
        >
          <FaArrowsAltH className="text-[#C29150] text-lg sm:text-xl" />
        </div>
      </div>
    </div>
  );
};

// =============================
//          MAIN SECTION
// =============================
const BeforeAfterSection = () => {
  const beforeAfterPairs = [
    { before: "/beforeafter1-1.webp", after: "/beforeafter1-2.webp" },
    { before: "/beforeafter2-1.webp", after: "/beforeafter2-2.webp" },
    { before: "/beforeafter3-1.webp", after: "/beforeafter3-2.webp" },
  ];

  return (
    <section className="bg-[#F5F1E8] py-20 px-4 sm:px-10 md:px-16 lg:px-24">

      {/* SECTION TITLE */}
      <div className="max-w-7xl mx-auto text-center mb-16">
        <div className="flex justify-center items-center gap-4 mb-2">
          <div className="w-[80px] h-[2px] bg-[#C29150]"></div>
          <span className="uppercase text-[14px] tracking-[0.25em] text-[#C29150]">
            Natural Results
          </span>
          <div className="w-[80px] h-[2px] bg-[#C29150]"></div>
        </div>

        <h2
          className="text-[38px] sm:text-[48px] text-[#0D1B2A] leading-tight"
          style={{ fontFamily: '"DM Serif Display", serif' }}
        >
          Before and After
        </h2>
      </div>

      {/* GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {beforeAfterPairs.map((pair, idx) => (
          <BeforeAfterSlider
            key={idx}
            before={pair.before}
            after={pair.after}
          />
        ))}
      </div>

    </section>
  );
};

export default BeforeAfterSection;
