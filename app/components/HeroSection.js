import { FaClock, FaStar, FaAward, FaBuilding, FaDesktop } from "react-icons/fa";

const Page = () => {
  return (
    <section className="relative z-10 w-full overflow-visible">
      {/* ==================== Video Section ==================== */}
      <div className="relative h-[90vh] w-full">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover"
        >
          <source src="/face-video-main.mp4" type="video/mp4" />
        </video>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* Hero Content */}
        <div className="relative z-20 flex flex-col justify-center items-start h-full max-w-4xl px-6 sm:px-10 text-white">
          {/* Title */}
          <div className="flex items-center gap-4 mb-4">
            <h4 className="text-[#C29150] uppercase tracking-[0.25em] text-sm sm:text-base">
              FACELIFT
            </h4>
            <div className="w-[80px] h-[2px] bg-[#C29150]"></div>
          </div>

          {/* Main Heading */}
          <h1 className="font-dmserif text-[44px] sm:text-[60px] font-bold leading-[1.1] text-white mb-6">
            Facelift Surgery at Leeds <br /> Private Hospital
          </h1>

          {/* Paragraph */}
          <p className="text-base sm:text-lg text-white/90 mb-6 max-w-2xl leading-relaxed">
            Welcome to Leeds Private Hospital, where we specialise in advanced
            facelift and neck lift surgeries to help restore your youthful
            appearance.
          </p>

          {/* Icon Row */}
          <div className="flex items-center gap-3 mb-10">
            <FaDesktop className="text-[#C29150] text-xl" />
            <span className="text-white text-base sm:text-lg">
              Virtual and in-person consultations
            </span>
          </div>

          {/* Button */}
          <button className="text-white uppercase tracking-[0.25em] border-b-[2px] border-[#C29150] pb-1 hover:text-[#C29150] hover:border-[#C29150] transition-all duration-300">
            Learn More
          </button>
        </div>
      </div>

      {/* ==================== White Section ==================== */}
      {/* Adds extra white space only in mobile for spacing the blue section */}
      <div className="bg-white h-[250px] sm:h-[180px] md:h-[220px] relative z-10"></div>

      {/* ==================== Floating Info Box (Mobile) ==================== */}
      <div
        className="
          sm:hidden 
          absolute left-1/2 transform -translate-x-1/2 
          bg-[#0D1B2A] text-white 
          py-8 px-6 
          w-[92%]
          rounded-md flex flex-col items-center gap-5 
          shadow-lg border border-[#13263D]
          z-[100]
          bottom-[-60px]
        "
      >
        <div className="flex flex-col items-center gap-3 text-center text-[14px]">
          <FaClock className="text-[#C29150] text-lg" />
          <span>Out of hours aftercare</span>
        </div>
        <div className="flex flex-col items-center gap-3 text-center text-[14px]">
          <FaStar className="text-[#C29150] text-lg" />
          <span>5 star rated hospital</span>
        </div>
        <div className="flex flex-col items-center gap-3 text-center text-[14px]">
          <FaAward className="text-[#C29150] text-lg" />
          <span>Award winning surgical team</span>
        </div>
        <div className="flex flex-col items-center gap-3 text-center text-[14px]">
          <FaBuilding className="text-[#C29150] text-lg" />
          <span>State of the art facilities</span>
        </div>
      </div>

      {/* ==================== Floating Info Box (Desktop) ==================== */}
      <div
        className="
          hidden sm:flex 
          absolute left-1/2 transform -translate-x-1/2 -translate-y-[130%]
          bg-[#0D1B2A] text-white 
          py-10 px-10 
          w-[80%] lg:w-[70%]
          rounded-md justify-around items-center 
          shadow-2xl border border-[#13263D]
          z-[100]
          bottom-0
        "
      >
        <div className="flex items-center gap-3 text-[15px]">
          <FaClock className="text-[#C29150] text-2xl" />
          <span>Out of hours aftercare</span>
        </div>
        <div className="flex items-center gap-3 text-[15px]">
          <FaStar className="text-[#C29150] text-2xl" />
          <span>5 star rated hospital</span>
        </div>
        <div className="flex items-center gap-3 text-[15px]">
          <FaAward className="text-[#C29150] text-2xl" />
          <span>Award winning surgical team</span>
        </div>
        <div className="flex items-center gap-3 text-[15px]">
          <FaBuilding className="text-[#C29150] text-2xl" />
          <span>State of the art facilities</span>
        </div>
      </div>
    </section>
  );
};

export default Page;
