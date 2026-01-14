"use client";

export default function PatientFactsheets() {
  return (
    <section className="w-full bg-white py-24 mb-15 px-6 sm:px-10 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto text-center">
        {/* Subtitle */}
        <h4 className="text-[#26A6C9] uppercase tracking-wider text-[15px] font-semibold mb-2">
          FACTSHEETS
        </h4>

        {/* Main Title */}
        <h2 className="text-[#1B1F53] font-bold text-[36px] sm:text-[44px] leading-tight mb-16">
          Download Patient Factsheets
        </h2>

        {/* ----------------------- FACTSHEET CARDS ----------------------- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* 1 */}
          <div className="flex flex-col items-center text-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 90 90"
              className="w-16 h-16 text-[#0BB5E0] fill-[#0BB5E0] mb-4"
            >
              <rect x="15" y="20" width="60" height="10" rx="2" />
              <rect x="15" y="40" width="60" height="10" rx="2" />
              <rect x="15" y="60" width="60" height="10" rx="2" />
            </svg>
            <p className="text-[#1B1F53] text-[20px] font-semibold leading-snug max-w-xs">
              How To Sleep After A Hair Transplant
            </p>
          </div>

          {/* 2 */}
          <div className="flex flex-col items-center text-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 90 90"
              className="w-16 h-16 text-[#0BB5E0] fill-[#0BB5E0] mb-4"
            >
              <rect x="15" y="20" width="60" height="10" rx="2" />
              <rect x="15" y="40" width="60" height="10" rx="2" />
              <rect x="15" y="60" width="60" height="10" rx="2" />
            </svg>
            <p className="text-[#1B1F53] text-[20px] font-semibold leading-snug max-w-xs">
              How To Wash Your Head After A Hair Transplant
            </p>
          </div>

          {/* 3 */}
          <div className="flex flex-col items-center text-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 90 90"
              className="w-16 h-16 text-[#0BB5E0] fill-[#0BB5E0] mb-4"
            >
              <rect x="15" y="20" width="60" height="10" rx="2" />
              <rect x="15" y="40" width="60" height="10" rx="2" />
              <rect x="15" y="60" width="60" height="10" rx="2" />
            </svg>
            <p className="text-[#1B1F53] text-[20px] font-semibold leading-snug max-w-xs">
              How To Reduce Scalp Redness After Procedure
            </p>
          </div>
        </div>

        {/* ----------------------- LOGO SECTION ----------------------- */}

        <div className="mt-24">
          {/* Desktop Grid */}
          <div className="hidden md:grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 items-center justify-center">
            <img
              src="/6-bma-logo-300x101.png.webp"
              className="w-40 opacity-90 mx-auto"
              alt="Logo 1"
            />
            <img
              src="/6-lastpage-image2.webp"
              className="w-40 opacity-90 mx-auto"
              alt="Logo 2"
            />
            <img
              src="/doctify-logo-768x200.png.webp"
              className="w-40 opacity-90 mx-auto"
              alt="Logo 3"
            />
            <img
              src="/top-doctors-logo.png.webp"
              className="w-40 opacity-90 mx-auto"
              alt="Logo 4"
            />
            <img
              src="/6-last-page.webp"
              className="w-40 opacity-90 mx-auto"
              alt="Logo 5"
            />
          </div>

          {/* Mobile Auto-Scrolling */}
          <div className="md:hidden overflow-hidden mt-10">
            <div className="flex items-center gap-10 animate-scroll">
              {/* Original Row */}
              <img
                src="/6-bma-logo-300x101.png.webp"
                className="w-32 opacity-90"
              />
              <img src="/6-lastpage-image2.webp" className="w-32 opacity-90" />
              <img
                src="/doctify-logo-768x200.png.webp"
                className="w-32 opacity-90"
              />
              <img
                src="/top-doctors-logo.png.webp"
                className="w-32 opacity-90"
              />
              <img src="/6-last-page.webp" className="w-32 opacity-90" />

              {/* Duplicate Row (for infinite scroll) */}
              <img
                src="/6-bma-logo-300x101.png.webp"
                className="w-32 opacity-90"
              />
              <img src="/6-lastpage-image2.webp" className="w-32 opacity-90" />
              <img
                src="/doctify-logo-768x200.png.webp"
                className="w-32 opacity-90"
              />
              <img
                src="/top-doctors-logo.png.webp"
                className="w-32 opacity-90"
              />
              <img src="/6-last-page.webp" className="w-32 opacity-90" />
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-scroll {
          width: max-content;
          animation: scroll 18s linear infinite;
        }
      `}</style>
    </section>
  );
}
