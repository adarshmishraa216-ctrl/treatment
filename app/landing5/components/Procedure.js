import { FaClock, FaBriefcase, FaRunning } from "react-icons/fa";

const ProcedureSection = () => {
  return (
    <section className="w-full bg-white text-center py-10 px-6 relative z-10">
      <div className="max-w-5xl mx-auto mb-10"></div>

      <div className="w-screen relative left-1/2 right-1/2 -mx-[50vw] bg-[#1B1F53] text-white py-12 px-6 sm:px-10">
        <div className="max-w-7xl mx-auto">

          {/* Title */}
          <div className="text-center mb-6">
            <span className="text-[#3FC0EB] uppercase tracking-[0.25em] text-[14px]">
              Rhinoplasty
            </span>
            <div className="w-16 h-[2px] bg-[#3FC0EB] mx-auto mt-2 mb-4"></div>
            <h3 className="font-dmserif text-[32px] sm:text-[42px]">
              Procedure At A Glance
            </h3>
          </div>

          <div className="w-full border-t border-gray-600 my-10"></div>

          {/* ICON GRID — CUSTOM RESPONSIVE BEHAVIOUR */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 text-center">

            {/* ITEM 1 */}
            <div className="flex flex-col items-center col-span-1">
              <FaClock className="text-[#3FC0EB] text-3xl mb-2" />
              <h4 className="text-white font-bold text-[16px] sm:text-[18px] mb-1">
                 Surgery Time
              </h4>
              <p className="text-[14px] sm:text-[15px]">90 minutes</p>
            </div>

            {/* ITEM 2 */}
            <div className="flex flex-col items-center col-span-1">
              <FaBriefcase className="text-[#3FC0EB] text-3xl mb-2" />
              <h4 className="text-white font-bold text-[16px] sm:text-[18px] mb-1">
                Back to work
              </h4>
              <p className="text-[14px] sm:text-[15px]">2 weeks</p>
            </div>

            {/* ITEM 3 — CENTER ON MOBILE */}
            <div className="flex flex-col items-center col-span-2 md:col-span-1 mx-auto">
              <FaRunning className="text-[#3FC0EB] text-3xl mb-2" />
              <h4 className="text-white font-bold text-[16px] sm:text-[18px] mb-1">
                Full recovery
              </h4>
              <p className="text-[14px] sm:text-[15px]">6 to 12 weeks</p>
            </div>

          </div>
        </div>
      </div>

    </section>
  );
};

export default ProcedureSection;
