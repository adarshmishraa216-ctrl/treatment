"use client";
import Image from "next/image";

const BeforeAfterGallery = () => {
  const images = [
    "/5beforeafter-1.webp",
    "/5beforeafter-2.webp"
  ];

  return (
    <section className="bg-[#F5F1E8] py-20 px-4 sm:px-10 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto text-center mb-8">
        <div className="flex justify-center items-center gap-4 mb-3">
          <div className="w-[80px] h-[2px] bg-[#3FC0EB]"></div>
          <span className="uppercase text-[#3FC0EB] tracking-[0.25em] text-[14px]">Results</span>
          <div className="w-[80px] h-[2px] bg-[#3FC0EB]"></div>
        </div>
        <h2 className="text-[40px] sm:text-[48px] text-[#0D1B2A]" style={{ fontFamily: '"DM Serif Display", serif' }}>
          Eyelid Reduction Before and Afters
        </h2>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-y-2 gap-x-2">
        {images.map((src, index) => (
          <div key={index} className="relative w-full h-[120px] sm:h-[200px] md:h-[220px] overflow-hidden bg-white">
            <Image src={src} alt={`before after ${index}`} fill className="object-center" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default BeforeAfterGallery;