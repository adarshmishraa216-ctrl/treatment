"use client";

export default function FueFutSection() {
  return (
    <section className="w-full bg-[#E8FAFF] py-20 px-6 sm:px-10 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-14 items-center">

        {/* LEFT SIDE TEXT */}
        <div className="text-left">
          
          {/* Small Heading */}
          <h3 className="text-[#26A6C9] uppercase tracking-wide text-[14px] font-semibold mb-3">
            HAIR TRANSPLANTS
          </h3>

          {/* Main Title */}
          <h2 className="text-[#1B1F53] font-bold text-[34px] sm:text-[42px] md:text-[48px] leading-tight mb-6">
            Surgeon-Led FUE & FUT <br /> Transplants
          </h2>

          {/* Paragraph */}
          <p className="text-[#4F5671] text-[17px] leading-relaxed mb-10 max-w-xl">
            FUE, Follicular Unit Excision and FUT, Follicular Unit Transplant are the 
            two main transplant techniques. At The Hair Dr Clinic we offer both these 
            treatments and therefore can advise which one is best for you. FUE and FUT 
            are different surgical procedures and during your consultation, your surgeon 
            will recommend the procedure that is right for you.
          </p>

          {/* Buttons */}
         
        </div>

        {/* RIGHT SIDE IMAGE PLACEHOLDER */}
        <div className="w-full h-[380px] bg-white rounded-xl shadow-md overflow-hidden">
          {/* Replace this <div> with your <Image> component */}
          <img src="6-benefit-image.webp" alt="" className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-500"/>
            
         
        </div>

      </div>
    </section>
  );
}
