import React from "react";

const KeyConsiderations = () => {
  return (
    <>
      {/* ---------- Top Section (Beige Background) ---------- */}
      <section className="relative bg-[#F5F1E8] pb-48 pt-24 px-6 sm:px-10 md:px-16 lg:px-24">
        <div className="max-w-6xl mx-auto">
          {/* ---------- Section Heading ---------- */}
          <div className="flex items-center gap-3 mb-3">
            <div className="w-[70px] h-[2px] bg-[#C29150]"></div>
            <span className="uppercase text-[#C29150] tracking-[0.25em] text-[13px]">
              More Information
            </span>
          </div>

          <h2
            className="text-[42px] sm:text-[50px] text-[#0D1B2A] leading-tight mb-10"
            style={{
              fontFamily: '"DM Serif Display", serif',
              fontWeight: 400,
            }}
          >
            Key Considerations
          </h2>

          {/* ---------- Two-Column Grid ---------- */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10 text-[#0D1B2A]">
            {/* Row 1 */}
            <div>
              <h3
                className="text-[22px] font-normal mb-2"
                style={{ fontFamily: '"DM Serif Display", serif' }}
              >
                Treatment Duration
              </h3>
              <p className="text-[16px] text-gray-800 leading-relaxed">
                <strong>Mini Facelift:</strong> 1–1.5 hours <br />
                <strong>Full Facelift/Neck Lift:</strong> Several hours,
                depending on the complexity.
              </p>
            </div>

            {/* Row 2 */}
            <div>
              <h3
                className="text-[22px] font-normal mb-2"
                style={{ fontFamily: '"DM Serif Display", serif' }}
              >
                Type Of Anaesthesia
              </h3>
              <p className="text-[16px] text-gray-800 leading-relaxed">
                <strong>
                  Local Anaesthetic with Sedation or General Anaesthetic:
                </strong>{" "}
                This will depend on the technique used and your individual
                needs. Our team will discuss the best option for your comfort.
              </p>
            </div>

            {/* Row 3 */}
            <div>
              <h3
                className="text-[22px] font-normal mb-2"
                style={{ fontFamily: '"DM Serif Display", serif' }}
              >
                Aftercare Requirements
              </h3>
              <p className="text-[16px] text-gray-800 leading-relaxed mb-3">
                Post-surgery, it is essential to rest for around 2 weeks and
                avoid strenuous activities. We may recommend wearing a bandage
                around the head and neck to aid in healing.
              </p>
              <p className="text-[16px] text-gray-800 leading-relaxed">
                Discomfort can be managed with over-the-counter pain relief. A
                follow-up appointment will be arranged to monitor your progress
                and remove any stitches.
              </p>
            </div>

            {/* Row 4 */}
            <div>
              <h3
                className="text-[22px] font-normal mb-2"
                style={{ fontFamily: '"DM Serif Display", serif' }}
              >
                Back To Work (Recovery)
              </h3>
              <p className="text-[16px] text-gray-800 leading-relaxed">
                <strong>Mini Facelift:</strong> You can typically return to work
                within 1–2 weeks. <br />
                <strong>Full Facelift:</strong> Expect a recovery period of 2–3
                weeks, during which swelling and bruising will gradually
                subside.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Floating Section (Overlapping) ---------- */}
      <section className="relative bg-white pt-32 pb-16">
        <div className="max-w-5xl mx-auto -mt-48 relative z-10 px-4 sm:px-6">
          {/* ---------- White Card ---------- */}
          <div className="bg-white text-center py-12 px-6 sm:px-10 shadow-lg border border-[#E5E5E5] rounded-lg sm:rounded-t-lg md:border-t-2 md:border-[#C29150]">
            <div className="flex justify-center items-center gap-3 mb-3">
              <div className="w-[70px] h-[2px] bg-[#C29150]"></div>
              <span className="uppercase text-[#C29150] tracking-[0.25em] text-[13px]">
                Pricing
              </span>
              <div className="w-[70px] h-[2px] bg-[#C29150]"></div>
            </div>

            <h2
              className="text-[36px] sm:text-[46px] text-[#0D1B2A] mb-5 leading-tight"
              style={{
                fontFamily: '"DM Serif Display", serif',
                fontWeight: 400,
              }}
            >
              Treatment Cost
            </h2>

            <p className="text-gray-700 max-w-2xl mx-auto text-[15px] mb-5 leading-relaxed">
              The cost of your treatment may depend on a number of factors. The
              below is a guide to pricing and may be subject to change.
            </p>

            <p className="text-[#0D1B2A] font-semibold text-[17px] mb-6">
              Starts at £7500
            </p>

            <button className="text-[14px] tracking-[0.25em] uppercase text-[#0D1B2A] font-medium hover:text-[#C29150] transition-all border-b-2 border-[#C29150] pb-1">
              Get Started
            </button>
          </div>

          {/* ---------- Bottom Finance Bar ---------- */}
          <div className="bg-[#0D1B2A] text-white py-6 text-center text-[16px] sm:text-[18px] font-semibold px-4 sm:px-0 mt-[-1px] rounded-b-lg">
            <span className="text-[#C29150]">0% Finance Available</span> – Talk
            to us about our range of finance options
          </div>
        </div>
      </section>
    </>
  );
};

export default KeyConsiderations;
