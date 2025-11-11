import { FaClock, FaBriefcase, FaRunning, FaCoins } from "react-icons/fa";

const ProcedureSection = () => {
  return (
    <section className="w-full bg-white text-center py-10  px-6 relative z-10">
      {/* ↑ Added mt-28 to push this section below the floating blue box
          and z-10 to ensure it sits behind hero section’s z-30 */}

      {/* --- TOP TEXT --- */}
      <div className="max-w-5xl mx-auto mb-16">
        <h2 className="font-dmserif text-[38px] sm:text-[48px] text-[#0D1B2A] leading-tight mb-6">
          Our expert surgeons provide natural, <br />
          long-lasting results using the latest <br />
          techniques, ensuring a smooth recovery <br />
          process with minimal downtime.
        </h2>
        <p className="text-gray-700 text-[18px] leading-relaxed">
          Whether you’re looking for full facial rejuvenation or a subtle
          enhancement, we are committed to delivering tailored care and
          exceptional outcomes.
        </p>
      </div>

      {/* --- DARK BLUE BOX --- */}
      <div className="bg-[#0D1B2A] text-white w-[90%] sm:w-[85%] md:w-[80%] mx-auto rounded-md shadow-lg py-12 px-8">
        {/* Subheading */}
        <div className="text-center mb-6">
          <span className="text-[#C29150] uppercase tracking-[0.25em] text-[14px]">
            FACELIFT
          </span>
          <div className="w-16 h-[2px] bg-[#C29150] mx-auto mt-2 mb-4"></div>
          <h3 className="font-dmserif text-[36px] sm:text-[42px]">
            Procedure At A Glance
          </h3>
        </div>

        {/* Divider line */}
        <div className="w-full border-t border-gray-600 my-10"></div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {/* Item 1 */}
          <div className="flex flex-col items-center">
            <FaClock className="text-[#C29150] text-3xl mb-2" />
            <h4 className="text-[#C29150] font-bold text-[18px] mb-1">
              Procedure Time
            </h4>
            <p className="text-[15px]">6–8 hours</p>
          </div>

          {/* Item 2 */}
          <div className="flex flex-col items-center">
            <FaBriefcase className="text-[#C29150] text-3xl mb-2" />
            <h4 className="text-[#C29150] font-bold text-[18px] mb-1">
              Return to Work
            </h4>
            <p className="text-[15px]">2–3 weeks</p>
          </div>

          {/* Item 3 */}
          <div className="flex flex-col items-center">
            <FaRunning className="text-[#C29150] text-3xl mb-2" />
            <h4 className="text-[#C29150] font-bold text-[18px] mb-1">
              Full Recovery
            </h4>
            <p className="text-[15px]">6 months</p>
          </div>

          {/* Item 4 */}
          <div className="flex flex-col items-center">
            <FaCoins className="text-[#C29150] text-3xl mb-2" />
            <h4 className="text-[#C29150] font-bold text-[18px] mb-1">Price</h4>
            <p className="text-[15px]">Starts at £7500</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcedureSection;
