import { FaClock, FaBriefcase, FaRunning, FaCoins } from "react-icons/fa";

const ProcedureSection = () => {
  return (
    <section className="w-full bg-white text-center py-10 px-6 relative z-10">
      <div className="max-w-5xl mx-auto mb-10"></div>

      <div className="w-screen relative left-1/2 right-1/2 -mx-[50vw] bg-[#0D1B2A] text-white shadow-lg py-12 px-6 sm:px-10">
        <div className="max-w-7xl mx-auto">

          {/* Header */}
          <div className="text-center mb-6">
            <span className="text-[#C29150] uppercase tracking-[0.25em] text-[14px]">
              Rhinoplasty
            </span>
            <div className="w-16 h-[2px] bg-[#C29150] mx-auto mt-2 mb-4"></div>

            <h3 className="font-dmserif text-[32px] sm:text-[42px]">
              Procedure At A Glance
            </h3>
          </div>

          <div className="w-full border-t border-gray-600 my-10"></div>

          {/* GRID */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center w-full">

            {/* 1 */}
            <div className="flex flex-col items-center px-2">
              <FaClock className="text-[#C29150] text-3xl mb-2" />
              <h4 className="text-[#C29150] font-bold text-[16px] sm:text-[18px] mb-1">
                Procedure Time
              </h4>
              <p className="text-[14px] sm:text-[15px]">1–2 hours</p>
            </div>

            {/* 2 */}
            <div className="flex flex-col items-center px-2">
              <FaBriefcase className="text-[#C29150] text-3xl mb-2" />
              <h4 className="text-[#C29150] font-bold text-[16px] sm:text-[18px] mb-1">
                Return to Work
              </h4>
              <p className="text-[14px] sm:text-[15px]">5–7 days</p>
            </div>

            {/* 3 */}
            <div className="flex flex-col items-center px-2">
              <FaRunning className="text-[#C29150] text-3xl mb-2" />
              <h4 className="text-[#C29150] font-bold text-[16px] sm:text-[18px] mb-1">
                Full Recovery
              </h4>
              <p className="text-[14px] sm:text-[15px]">2–3 weeks</p>
            </div>

            {/* 4 */}
            <div className="flex flex-col items-center px-2">
              <FaCoins className="text-[#C29150] text-3xl mb-2" />
              <h4 className="text-[#C29150] font-bold text-[16px] sm:text-[18px] mb-1">
                Price
              </h4>
              <p className="text-[14px] sm:text-[15px]">Upper From £2000</p>
              <p className="text-[14px] sm:text-[15px]">Lower From £3000</p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcedureSection;
