import React from "react";

const KeyConsiderations = () => {
  return (
    <>
     <section className="relative bg-[#F5F1E8] pb-48 pt-24 px-6 sm:px-10 md:px-16 lg:px-24">
    <div className="max-w-6xl mx-auto">
        {/* 1. Updated Subtitle and Title to Match Image */}
        <div className="flex items-center gap-3 mb-2">
            {/* Removed the line divider as it's not present in the image */}
            <span className="uppercase text-[#C29150] tracking-[0.25em] text-[13px] font-semibold">THE PROCEDURE</span>
        </div>
        <h2 className="text-[42px] sm:text-[50px] text-[#0D1B2A] leading-tight mb-12" style={{ fontFamily: '"DM Serif Display", serif', fontWeight: 400 }}>What to Expect</h2>
        
        {/* 2. Updated Content Structure to Match the Steps in the Image */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-10 text-[#0D1B2A] leading-relaxed">
            
            {/* Step 1: Consultation */}
            <div className="md:col-span-1">
                <h3 className="text-[30px] font-bold mb-2" style={{ fontFamily: '"DM Serif Display", serif' }}>Consultation</h3>
                <p className="text-[16px] text-gray-800">Your surgeon will evaluate your hairline, scalp flexibility, and overall facial structure to develop a personalised plan. They'll use advanced techniques to create a natural hairline that complements your features.</p>
            </div>

            {/* Step 4: Securing the New Hairline (Placed in the second column, first row) */}
            <div className="md:col-span-1">
                <h3 className="text-[30px] font-bold mb-2" style={{ fontFamily: '"DM Serif Display", serif' }}>Securing the New Hairline</h3>
                <p className="text-[16px] text-gray-800">The repositioned scalp is securely anchored in place with sutures to provide a stable and long-lasting result.</p>
            </div>

            {/* Step 2: Making the Incision */}
            <div className="md:col-span-1">
                <h3 className="text-[30px] font-extrabold mb-2" style={{ fontFamily: '"DM Serif Display", serif' }}>Making the Incision</h3>
                <p className="text-[16px] text-gray-800">A precise incision is made along your natural hairline, ensuring any scarring remains discreet and easily hidden within the hair.</p>
            </div>

            {/* Step 5: Closing the Incision (Placed in the second column, second row) */}
            <div className="md:col-span-1">
                <h3 className="text-[30px] font-bold mb-2" style={{ fontFamily: '"DM Serif Display", serif' }}>Closing the Incision</h3>
                <p className="text-[16px] text-gray-800">The incision is meticulously closed with fine sutures to encourage smooth healing and minimise visible scarring.</p>
                <p className="text-[16px] text-gray-800 mt-4">The entire procedure usually takes about 2-3 hours, depending on your specific needs and goals.</p>
            </div>
            
            {/* Step 3: Advancing the Hairline (Placed in the first column, third row) */}
            <div className="md:col-span-1">
                <h3 className="text-[30px] font-bold mb-2" style={{ fontFamily: '"DM Serif Display", serif' }}>Advancing the Hairline</h3>
                <p className="text-[16px] text-gray-800">The scalp is carefully shifted forward to lower the forehead height, and any excess skin from the upper forehead is removed.</p>
            </div>
            
            {/* An empty div to maintain the two-column alignment for the content above */}
            <div className="md:col-span-1"></div>

        </div>

        {/* 3. Added "BOOK CONSULTATION" link/button */}
        <div className="mt-20">
            <button className="text-[#0D1B2A] uppercase tracking-[0.25em] border-b-[2px] border-[#C29150] pb-1 hover:text-[#C29150] transition-all duration-300">BOOK CONSULTATION</button>
        </div>
    </div>
</section>

      <section className="relative bg-white pt-32 pb-16">
        <div className="max-w-5xl mx-auto -mt-48 relative z-10 px-4 sm:px-6">
          <div className="bg-white text-center py-12 px-6 sm:px-10 shadow-lg border border-[#E5E5E5] rounded-t-lg md:border-t-2 md:border-[#C29150]">
            <div className="flex justify-center items-center gap-3 mb-3">
              <div className="w-[70px] h-[2px] bg-[#C29150]"></div>
              <span className="uppercase text-[#C29150] tracking-[0.25em] text-[13px]">Pricing</span>
              <div className="w-[70px] h_[2px] bg-[#C29150]"></div>
            </div>

            <h2 className="text-[36px] sm:text-[46px] text-[#0D1B2A] mb-4" style={{ fontFamily: '"DM Serif Display", serif', fontWeight: 400 }}>Treatment Cost</h2>

            <p className="text-gray-700 max-w-2xl mx-auto text-[15px] mb-5">The cost of treatment varies based on individual needs. The amount below is a guideline and may change after consultation.</p>

            <p className="text-[#0D1B2A] font-semibold text-[17px] mb-6">Starts at £6000</p>

            <button className="text-[14px] tracking-[0.25em] uppercase text-[#0D1B2A] font-medium hover:text-[#C29150] transition-all border-b-2 border-[#C29150] pb-1">Get Started</button>
          </div>

          <div className="bg-[#0D1B2A] text-white py-6 text-center text-[16px] sm:text-[18px] font-semibold rounded-b-lg">
            <span className="text-[#C29150]">0% Finance Available</span> – Talk to us about our finance options.
          </div>
        </div>
      </section>
    </>
  );
};

export default KeyConsiderations;