import Image from "next/image";
import { FaArrowsAltH } from "react-icons/fa";

const BeforeAfterSection = () => {
  const beforeAfterPairs = [
    { before: "/beforeafter1-1.webp", after: "/beforeafter1-2.webp" },
    { before: "/beforeafter2-1.webp", after: "/beforeafter2-2.webp" },
    { before: "/beforeafter3-1.webp", after: "/beforeafter3-2.webp" },
    { before: "/beforeafter4-1.webp", after: "/beforeafter4-2.webp" },
    { before: "/beforeafter5-1.webp", after: "/beforeafter5-2.webp" },
    { before: "/beforeafter6-1.webp", after: "/beforeafter6-2.webp" },
  ];

  return (
    <section className="bg-[#F5F1E8] py-20 px-4 sm:px-10 md:px-16 lg:px-24">
      {/* ---------- Heading ---------- */}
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

      {/* ---------- 6 Boxes Grid ---------- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {beforeAfterPairs.map((pair, index) => (
          <div
            key={index}
            className="bg-white rounded-xl overflow-hidden shadow-lg relative"
          >
            <div className="flex flex-row relative w-full h-[380px] sm:h-[420px]">
              {/* Before Image */}
              <div className="relative w-1/2 h-full overflow-hidden">
                <Image
                  src={pair.before}
                  alt={`Before ${index + 1}`}
                  fill
                  className="object-cover object-center"
                />
              </div>

              {/* After Image */}
              <div className="relative w-1/2 h-full overflow-hidden">
                <Image
                  src={pair.after}
                  alt={`After ${index + 1}`}
                  fill
                  className="object-cover object-center"
                />
              </div>

              {/* Vertical Divider Line */}
              <div className="absolute top-0 left-1/2 w-[2px] h-full bg-white z-20"></div>

              {/* Center Arrow Icon */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30">
                <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full bg-white/80 backdrop-blur-sm border border-white shadow-md">
                  <FaArrowsAltH className="text-[#C29150] text-lg sm:text-xl" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BeforeAfterSection;
