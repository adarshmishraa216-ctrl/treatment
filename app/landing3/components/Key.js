import React from "react";

const KeyConsiderations = () => {
  return (
    <>
      <section className="relative bg-[#F5F1E8] pb-48 pt-24 px-6 sm:px-10 md:px-16 lg:px-24">
        <div className="max-w-6xl mx-auto">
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-14 text-[#0D1B2A] leading-relaxed">
            <div>
              <h3
                className="text-[22px] font-normal mb-2"
                style={{ fontFamily: '"DM Serif Display", serif' }}
              >
                Treatment Duration
              </h3>
              <p className="text-[16px] text-gray-800">
                Blepharoplasty typically takes between 1 to 2 hours, depending
                on the complexity of the procedure. While the results are
                long-lasting, the natural ageing process will continue, and some
                signs of ageing may eventually return, although this is often
                many years after surgery.
              </p>
            </div>

            <div>
              <h3
                className="text-[22px] font-normal mb-2"
                style={{ fontFamily: '"DM Serif Display", serif' }}
              >
                Type Of Anaesthesia
              </h3>
              <p className="text-[16px] text-gray-800">
                The procedure can be performed under local anaesthetic with
                sedation or general anaesthetic, depending on your individual
                circumstances. This will be discussed during your consultation.
                In preparation, you may be asked to stop certain medications two
                weeks prior to surgery, and fasting may be required if general
                anaesthesia is used.
              </p>
            </div>

            <div>
              <h3
                className="text-[22px] font-normal mb-2"
                style={{ fontFamily: '"DM Serif Display", serif' }}
              >
                Aftercare Requirements
              </h3>
              <p className="text-[16px] text-gray-800">
                After surgery, we will provide you with an eye ointment and
                instructions for keeping your eyes dry for the first 48 hours.
                Over-the-counter pain relief can help manage any discomfort.
                Dissolvable stitches will be used, and we will schedule
                follow-up appointments to monitor your healing.
              </p>
            </div>

            <div>
              <h3
                className="text-[22px] font-normal mb-2"
                style={{ fontFamily: '"DM Serif Display", serif' }}
              >
                Back To Work (Recovery)
              </h3>
              <p className="text-[16px] text-gray-800">
                Swelling and bruising may take 1 to 2 weeks to subside, and you
                may need to take time off work during this period. You should
                avoid driving for several days and refrain from strenuous
                exercise or heavy lifting for up to 2 weeks.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative bg-white pt-32 pb-16">
        <div className="max-w-5xl mx-auto -mt-48 relative z-10 px-4 sm:px-6">
          <div className="bg-white text-center py-12 px-6 sm:px-10 shadow-lg border border-[#E5E5E5] rounded-t-lg md:border-t-2 md:border-[#C29150]">
            <div className="flex justify-center items-center gap-3 mb-3">
              <div className="w-[70px] h-[2px] bg-[#C29150]"></div>
              <span className="uppercase text-[#C29150] tracking-[0.25em] text-[13px]">
                Pricing
              </span>
              <div className="w-[70px] h_[2px] bg-[#C29150]"></div>
            </div>

            <h2
              className="text-[36px] sm:text-[46px] text-[#0D1B2A] mb-4"
              style={{
                fontFamily: '"DM Serif Display", serif',
                fontWeight: 400,
              }}
            >
              Treatment Cost
            </h2>

            <p className="text-gray-700 max-w-2xl mx-auto text-[15px] mb-5">
              The cost of treatment varies based on individual needs. The amount
              below is a guideline and may change after consultation.
            </p>

            <p className="text-[#0D1B2A] font-semibold text-[17px] mb-2">
              Upper From £2000
            </p>
            <p className="text-[#0D1B2A] font-semibold text-[17px] mb-6">
              Lower From £3000
            </p>

            <button className="text-[14px] tracking-[0.25em] uppercase text-[#0D1B2A] font-medium hover:text-[#C29150] transition-all border-b-2 border-[#C29150] pb-1">
              Get Started
            </button>
          </div>

          <div
            className="bg-[#0D1B2A] text-white py-6 text-center text-[16px] sm:text-[18px] font-semibold rounded-b-lg"
            style={{ fontFamily: '"DM Serif Display", serif' }}
          >
            <span className="text-[#C29150]">0% Finance Available</span> – Talk
            to us about our finance options.
          </div>
        </div>
      </section>
    </>
  );
};

export default KeyConsiderations;
