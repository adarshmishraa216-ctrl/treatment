"use client";
import React from "react";

const EyelidTypes = () => {
  return (
    <section className="w-full bg-white py-20 px-6 sm:px-10 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16">

        {/* ===================== COLUMN 1 ===================== */}
        <div>
          <h2
            className="text-[40px] sm:text-[46px] text-[#0D1B2A] leading-tight mb-6"
            style={{ fontFamily: '"DM Serif Display", serif' }}
          >
            Ethnic <br /> Eyelid Surgery
          </h2>

          <p className="text-gray-700 text-[17px] leading-relaxed mb-4">
            We understand that eyelid anatomy varies across different
            ethnicities, and we tailor our surgical techniques to meet the
            unique needs of each patient.
          </p>

          <p className="text-gray-700 text-[17px] leading-relaxed mb-4">
            We specialise in ethnic blepharoplasty, offering personalised
            procedures for those with Asian, Middle Eastern, Afro-Caribbean, and
            Mediterranean backgrounds.
          </p>

          <p className="text-gray-700 text-[17px] leading-relaxed">
            Our surgeons respect and enhance the natural character of your
            features while achieving rejuvenation.
          </p>
        </div>

        {/* ===================== COLUMN 2 ===================== */}
        <div>
          <h2
            className="text-[40px] sm:text-[46px] text-[#0D1B2A] leading-tight mb-6"
            style={{ fontFamily: '"DM Serif Display", serif' }}
          >
            Revision <br /> Blepharoplasty
          </h2>

          <p className="text-gray-700 text-[17px] leading-relaxed mb-4">
            If you are unsatisfied with the results of a previous eyelid
            surgery, revision blepharoplasty may be the solution.
          </p>

          <p className="text-gray-700 text-[17px] leading-relaxed">
            This corrective procedure addresses issues such as asymmetry,
            scarring, or remaining puffiness. Our team specialises in complex
            cases, restoring the natural anatomy of the eyelid for a balanced,
            harmonious result.
          </p>
        </div>

        {/* ===================== COLUMN 3 ===================== */}
        <div>
          <h2
            className="text-[40px] sm:text-[46px] text-[#0D1B2A] leading-tight mb-6"
            style={{ fontFamily: '"DM Serif Display", serif' }}
          >
            Male <br /> Blepharoplasty
          </h2>

          <p className="text-gray-700 text-[17px] leading-relaxed mb-4">
            Male blepharoplasty enhances the appearance of the eyes while
            maintaining masculine features.
          </p>

          <p className="text-gray-700 text-[17px] leading-relaxed">
            Men prefer a less pronounced eyelid crease and lower brows, so our
            surgeons ensure a natural, refreshed look. The procedure lifts and
            tightens the skin without feminising the face, giving a distinctly
            masculine and youthful result.
          </p>
        </div>

      </div>
    </section>
  );
};

export default EyelidTypes;
