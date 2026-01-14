// components/TrustBar.jsx
import React from "react";

const TrustBar = () => {
  return (
    <section className="w-full bg-[#1B1F53] py-10">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-16 lg:px-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 text-center">

          {/* 1 — Over 3000 */}
          <div>
            <h3
              className="text-[36px] sm:text-[40px] font-semibold"
              style={{ color: "#40C1EC" }}
            >
              Over 3000
            </h3>
            <p className="text-white text-[16px] mt-2">
              Hair Transplants Performed
            </p>
          </div>

          {/* 2 — 6M */}
          <div>
            <h3
              className="text-[36px] sm:text-[40px] font-semibold"
              style={{ color: "#40C1EC" }}
            >
              6 Million
            </h3>
            <p className="text-white text-[16px] mt-2">
              Transplanted Hair Follicles
            </p>
          </div>

          {/* 3 — 1000+ Reviews */}
          <div>
            <h3
              className="text-[36px] sm:text-[40px] font-semibold"
              style={{ color: "#40C1EC" }}
            >
              Over 1,000
            </h3>
            <p className="text-white text-[16px] mt-2">
              5* Star Reviews
            </p>
          </div>

          {/* 4 — Locations */}
          <div>
            <h3
              className="text-[36px] sm:text-[40px] font-semibold"
              style={{ color: "#40C1EC" }}
            >
              We are in 9
            </h3>
            <p className="text-white text-[16px] mt-2">
              Different UK Locations
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default TrustBar;
