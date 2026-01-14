"use client";
import Image from "next/image";

const InsuranceScroller = () => {
  const logos = [
    "/Bupa.svg",
    "/4-eye-refral.webp",
    "/4-eye-refral4.webp",
    "/4eye-referal.webp",
    "/5875054575b29-vitality_health_rgb_5875054575a42.png.webp",
  ];

  return (
    <section className="pt-20 pb-40 px-6 sm:px-10 md:px-16 lg:px-24 bg-white">
      {/* TITLE */}
      <h2
        className="text-center text-[32px] sm:text-[42px] md:text-[48px] leading-tight mb-14 text-[#0D1B2A]"
        style={{ fontFamily: '"DM Serif Display", serif', fontWeight: 400 }}
      >
        We Accept Referrals From The NHS And All Major <br className="hidden sm:block" />
        Healthcare Insurers
      </h2>

      {/* SCROLLER WRAPPER */}
      <div className="overflow-hidden relative">
        <div className="flex animate-scroll gap-16 sm:gap-24">
          {[...logos, ...logos].map((logo, index) => (
            <div key={index} className="flex-shrink-0 w-[120px] sm:w-[160px] opacity-90">
              <Image
                src={logo}
                alt="Insurance Logo"
                width={180}
                height={80}
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </div>

      {/* ANIMATION */}
      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 18s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default InsuranceScroller;
