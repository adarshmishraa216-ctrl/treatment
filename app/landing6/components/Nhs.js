"use client";



export default function HeroPage() {
  return (
    <div className="min-h-[20vh] bg-[#fafafa] flex flex-col items-center justify-start relative">
      {/* CONTENT WRAPPER */}
      <div className="w-full max-w-6xl px-6 md:px-8 lg:px-16 pt-6">
        {/* NHS Badge */}
        <div className="flex justify-center">
          <div className="inline-flex items-center justify-center rounded-sm px-3 py-1 bg-[#015EB8] shadow-sm">
            <span className="text-2xl font-extrabold text-white">NHS</span>
          </div>
        </div>

        {/* Subtitle */}
        <div className="flex justify-center mt-3">
          <p className="text-xs md:text-sm text-[#37b7e6] font-semibold tracking-wider">
            AWARD WINNING HAIR TRANSPLANTS IN YORKSHIRE
          </p>
        </div>

        {/* Main Heading */}
        <div className="flex justify-center mt-4">
          <h1 className="text-2xl md:text-4xl lg:text-5xl leading-snug text-[#1f2540] font-extrabold text-center max-w-3xl">
            Why Have 1000s Of Patients Chosen
            <br />
            The Hair Dr For Their Hair Transplant?
          </h1>
        </div>

        {/* Paragraph */}
        <div className="flex justify-center mt-4">
          <p className="text-center text-[#4f5671] max-w-2xl text-sm md:text-base leading-relaxed">
            With over 3,000 surgical operations performed in the NHS, and
            specialist surgical expertise in hair transplants, you can trust us
            to deliver expert care and a high quality result. That’s why we’re
            the
            <span className="font-bold text-[#1f2540]">
              {" "}
              UK Hair Transplant Clinic Of The Year
            </span>{" "}
            2022–23.
          </p>
        </div>
      </div>

      {/* Bottom Thin Blue Line */}
      <div className="w-full mt-6">
        <div className="h-1 bg-gradient-to-r from-transparent via-[#c6f3f9] to-transparent" />
      </div>

      {/* WhatsApp Button */}
  

      {/* Background Decorative Image */}
      <img
        src={"/mnt/data/Screenshot 2025-11-21 at 7.40.23 PM.png"}
        alt="hero decorative"
        className="pointer-events-none select-none absolute right-0 bottom-0 max-w-[30%] opacity-10 hidden lg:block"
      />

      <style jsx>{`
        @media (min-width: 1024px) {
          h1 {
            letter-spacing: -0.5px;
          }
        }
      `}</style>
    </div>
  );
}
