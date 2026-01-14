"use client";

import Image from "next/image";

export default function BodyHairSection() {
  return (
    <section className="w-full bg-white py-20 px-6 sm:px-10 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-14 items-center">

        {/* LEFT SIDE IMAGE */}
        <div className="w-full h-auto rounded-2xl overflow-hidden">
          <Image
            src={"/6-Bodyhair-image.webp"}
            alt="Body Hair Follicle Unit Excision"
            width={900}
            height={700}
            className="w-full h-auto object-cover rounded-2xl"
          />
        </div>

        {/* RIGHT SIDE TEXT */}
        <div className="text-left">

          {/* Small Heading */}
          <h3 className="text-[#26A6C9] uppercase tracking-wide text-[15px] font-semibold mb-3">
            HAIR TRANSPLANTS
          </h3>

          {/* Main Title */}
          <h2 className="text-[#1B1F53] font-bold text-[36px] sm:text-[44px] leading-tight mb-6">
            Body Hair Follicle Unit <br /> Excision
          </h2>

          {/* Paragraph */}
          <p className="text-[#4F5671] text-[17px] leading-relaxed max-w-xl">
            In some circumstances, we’ll recommend Body Hair Follicular Unit 
            Excision (BHFUE). Hair is extracted using the FUE approach. BHFUE 
            is an advanced level of hair transplant used to expand the donor 
            area. BHFUE provides a larger ‘hair bank’, greatly increasing the 
            amount of donor hair that can be harvested. This can be useful if 
            there are less suitable donor sites on the scalp to choose from. 
            BHFUE requires body hair to be sufficiently matched in curl, colour 
            and coarseness to the area of hair loss.
          </p>

        </div>

      </div>
    </section>
  );
}
