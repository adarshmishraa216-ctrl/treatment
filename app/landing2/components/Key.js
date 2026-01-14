import React from "react";

const KeyConsiderations = () => {
  return (
    <>
      {/* ==================== KEY CONSIDERATIONS SECTION ==================== */}
      <section className="relative bg-[#F5F1E8] pb-48 pt-24 px-6 sm:px-10 md:px-16 lg:px-24">
        <div className="max-w-6xl mx-auto">
          {/* ---- Section Header ---- */}
          <div className="flex items-center gap-3 mb-2">
            <div className="w-[70px] h-[2px] bg-[#C29150]"></div>
            <span className="uppercase text-[#C29150] tracking-[0.25em] text-[13px]">
              More Information
            </span>
          </div>

          <h2
            className="text-[42px] sm:text-[50px] text-[#0D1B2A] leading-tight mb-12"
            style={{ fontFamily: '"DM Serif Display", serif', fontWeight: 400 }}
          >
            Key Considerations
          </h2>

          {/* ---- GRID ---- */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-14 text-[#0D1B2A] leading-relaxed">
            
            {/* Treatment Duration */}
            <div>
              <h3
                className="text-[22px] font-normal mb-2"
                style={{ fontFamily: '"DM Serif Display", serif' }}
              >
                Treatment Duration
              </h3>
              <p className="text-[16px] text-gray-800">
                Rhinoplasty is generally performed in 2 to 3 hours. Your surgeon
                will discuss specific details during your initial consultation,
                tailoring the approach based on your individual concerns and
                expected results.
              </p>
            </div>

            {/* Type of Anaesthesia */}
            <div>
              <h3
                className="text-[22px] font-normal mb-2"
                style={{ fontFamily: '"DM Serif Display", serif' }}
              >
                Type Of Anaesthesia
              </h3>
              <p className="text-[16px] text-gray-800">
                We use general anaesthetics for rhinoplasty. Once you awaken and
                the anaesthetic has worn off, painkillers will be prescribed to
                ease post-surgery discomfort. You will likely need this for
                several days following surgery.
              </p>
            </div>

            {/* Aftercare Requirements */}
            <div>
              <h3
                className="text-[22px] font-normal mb-2"
                style={{ fontFamily: '"DM Serif Display", serif' }}
              >
                Aftercare Requirements
              </h3>
              <p className="text-[16px] text-gray-800">
                The nose will be tender for the next couple of weeks, and healing
                is most effective when patients avoid touching, blowing, or
                subjecting the nose to trauma. Follow-up appointments are
                scheduled for 1 week, 1 month, and 6 months post-surgery.
              </p>
            </div>

            {/* Back To Work */}
            <div>
              <h3
                className="text-[22px] font-normal mb-2"
                style={{ fontFamily: '"DM Serif Display", serif' }}
              >
                Back To Work (Recovery)
              </h3>
              <p className="text-[16px] text-gray-800">
                The results of rhinoplasty are usually permanent and may take
                several weeks to fully develop as swelling settles. Most patients
                take 2 weeks off work, with a return to exercise and gym activity
                after 4 weeks.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== PRICING BOX ==================== */}
      <section className="relative bg-white pt-32 pb-16">
        <div className="max-w-5xl mx-auto -mt-48 relative z-10 px-4 sm:px-6">
          {/* White Pricing Card */}
          <div className="bg-white text-center py-12 px-6 sm:px-10 shadow-lg border border-[#E5E5E5] rounded-t-lg md:border-t-2 md:border-[#C29150]">
            
            {/* Header */}
            <div className="flex justify-center items-center gap-3 mb-3">
              <div className="w-[70px] h-[2px] bg-[#C29150]"></div>
              <span className="uppercase text-[#C29150] tracking-[0.25em] text-[13px]">
                Pricing
              </span>
              <div className="w-[70px] h-[2px] bg-[#C29150]"></div>
            </div>

            {/* Heading */}
            <h2
              className="text-[36px] sm:text-[46px] text-[#0D1B2A] mb-4"
              style={{ fontFamily: '"DM Serif Display", serif', fontWeight: 400 }}
            >
              Treatment Cost
            </h2>

            <p className="text-gray-700 max-w-2xl mx-auto text-[15px] mb-5">
              The cost of treatment varies based on individual needs. The amount
              below is a guideline and may change after consultation.
            </p>

            <p className="text-[#0D1B2A] font-semibold text-[17px] mb-6">
              Starts at £6000
            </p>

            <button className="text-[14px] tracking-[0.25em] uppercase text-[#0D1B2A] font-medium hover:text-[#C29150] transition-all border-b-2 border-[#C29150] pb-1">
              Get Started
            </button>
          </div>

          {/* Black Bottom Bar */}
          <div className="bg-[#0D1B2A] text-white py-6 text-center text-[16px] sm:text-[18px] font-semibold rounded-b-lg">
            <span className="text-[#C29150]">0% Finance Available</span> – Talk to
            us about our finance options.
          </div>
        </div>
      </section>
    </>
  );
};

export default KeyConsiderations;