"use client";
import Image from "next/image";
import { FaArrowsAltH } from "react-icons/fa";
import { useState, useRef } from "react";

const BeforeAfterSection = () => {
  const beforeAfterPairs = [
    { before: "/2beforeafter-1-1.webp", after: "/2beforeafter-1-2.webp" },
    { before: "/2beforeafter-2-1.webp", after: "/2beforeafter-2-2.webp" },
    { before: "/2beforeafter-3-1.webp", after: "/2beforeafter-3-2.webp" }
  ];

  return (
    <section className="bg-[#F5F1E8] py-20 px-4 sm:px-10 md:px-16 lg:px-24 select-none">
      
      {/* TITLE */}
      <div className="max-w-7xl mx-auto text-center mb-16">
        <div className="flex justify-center items-center gap-4 mb-2">
          <div className="w-[80px] h-[2px] bg-[#C29150]"></div>
          <span className="uppercase text-[#C29150] tracking-[0.25em] text-[14px]">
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
        {beforeAfterPairs.map((pair, index) => (
          <BeforeAfterCard key={index} before={pair.before} after={pair.after} />
        ))}
      </div>
    </section>
  );
};

const BeforeAfterCard = ({ before, after }) => {
  const [sliderPos, setSliderPos] = useState(50);
  const isDragging = useRef(false);
  const containerRef = useRef(null);

  const startDrag = () => { isDragging.current = true; };
  const stopDrag = () => { isDragging.current = false; };

  const handleMove = (e) => {
    if (!isDragging.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const x = ((clientX - rect.left) / rect.width) * 100;

    if (x > 2 && x < 98) setSliderPos(x);
  };

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-lg relative select-none">
      <div
        ref={containerRef}
        className="relative w-full h-[380px] sm:h-[420px]"
        onMouseMove={handleMove}
        onMouseUp={stopDrag}
        onMouseLeave={stopDrag}
        onTouchMove={handleMove}
        onTouchEnd={stopDrag}
      >
        {/* AFTER IMAGE (fixed in place) */}
        <Image
          src={after}
          fill
          alt="After"
          className="object-cover pointer-events-none select-none"
        />

        {/* BEFORE IMAGE (reveals with clip-path) */}
        <div
          className="absolute inset-0 pointer-events-none select-none"
          style={{
            clipPath: `inset(0 ${100 - sliderPos}% 0 0)`
          }}
        >
          <Image
            src={before}
            fill
            alt="Before"
            className="object-cover pointer-events-none select-none"
          />
        </div>

        {/* DIVIDER LINE */}
        <div
          className="absolute top-0 h-full w-[2px] bg-white z-20 pointer-events-none"
          style={{ left: `${sliderPos}%` }}
        ></div>

        {/* DRAG HANDLE */}
        <div
          className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2
                     w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/80 backdrop-blur-sm
                     border border-white shadow-md flex justify-center items-center
                     cursor-col-resize z-30"
          style={{ left: `${sliderPos}%` }}
          onMouseDown={startDrag}
          onTouchStart={startDrag}
        >
          <FaArrowsAltH className="text-[#C29150] text-lg sm:text-xl" />
        </div>
      </div>
    </div>
  );
};

export default BeforeAfterSection;
