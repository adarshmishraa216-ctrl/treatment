import Image from "next/image";

const Beforeafter = () => {
  const images = [
    "/3beforeafter1-1.webp",
    "/3beforeafter2-2.webp",
    "/3beforeafter3-3.webp",
    "/3beforeafter4-4.webp"
  ];

  return (
    <section className="bg-[#F5F1E8] py-20 px-4 sm:px-10 md:px-16 lg:px-24">

      {/* Title */}
      <div className="max-w-7xl mx-auto text-center mb-8">
        <div className="flex justify-center items-center gap-4 mb-3">
          <div className="w-[80px] h-[2px] bg-[#C29150]"></div>
          <span className="uppercase text-[#C29150] tracking-[0.25em] text-[14px]">
            Results
          </span>
          <div className="w-[80px] h-[2px] bg-[#C29150]"></div>
        </div>

        <h2
          className="text-[40px] sm:text-[48px] text-[#0D1B2A]"
          style={{ fontFamily: '"DM Serif Display", serif' }}
        >
          Eyelid Reduction Before and Afters
        </h2>
      </div>

      {/* IMAGE GRID WITH ULTRA SMALL GAP */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-y-2 gap-x-2">

        {images.map((img, index) => (
          <div
            key={index}
            className="relative w-full 
            h-[120px] sm:h-[200px] md:h-[220px] 
            overflow-hidden bg-white"
          >
            <Image
              src={img}
              alt={`before after ${index}`}
              fill
              className="object-contain"
            />
          </div>
        ))}

      </div>
    </section>
  );
};

export default Beforeafter;
