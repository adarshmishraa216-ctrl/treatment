"use client";

import Image from "next/image";

export default function BeardEyebrowEyelashSection() {
  return (
    <section className="w-full bg-[#E8FAFF] py-20 px-6 sm:px-10 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-14 items-center">

        {/* LEFT SIDE TEXT */}
        <div className="text-left">

          {/* Small Blue Heading */}
          <h3 className="text-[#26A6C9] uppercase tracking-wide text-[15px] font-semibold mb-3">
            OTHER HAIR TRANSPLANTS
          </h3>

          {/* Main Title */}
          <h2 className="text-[#1B1F53] font-bold text-[36px] sm:text-[44px] leading-tight mb-6">
            Beard, Eyebrow & <br /> Eyelash Transplants
          </h2>

          {/* Paragraph */}
          <p className="text-[#4F5671] text-[17px] leading-relaxed max-w-xl">
            Modern transplant techniques make it possible for us to transplant hair 
            to the beard, eyelashes, and eyebrow areas. Either FUE or FUT techniques 
            can be used for these procedures. Facial hair transplants can take from 
            three to eight hours, depending on the extent of the transplant. Donor 
            hair must be carefully matched in curl, colour and coarseness – 
            consequently, prices for these procedures are only available on request.
          </p>
        </div>

        {/* RIGHT SIDE IMAGE */}
        <div className="w-full h-auto rounded-2xl overflow-hidden">
          <Image
            src="/6-beard-image.webp"
            alt="Beard, Eyebrow & Eyelash Transplants"
            width={900}
            height={700}
            className="w-full h-auto object-cover rounded-2xl"
          />
        </div>

      </div>
    </section>
  );
}
