import Image from "next/image";
import { FaGlobeAmericas, FaBuilding, FaStar } from "react-icons/fa";
import { FaComputer } from "react-icons/fa6";

const ReadyToStartJourney = () => {
  return (
    <section className="bg-white py-24 px-6 sm:px-10 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* ---------- LEFT SIDE CONTENT ---------- */}
        <div className="text-[#0D1B2A]">
          {/* ---------- GOLDEN SUBHEADING ---------- */}
          <div className="flex items-center gap-3 mb-3">
            <span className="uppercase text-[#C29150] tracking-[0.25em] text-[13px] font-medium">
              Experts you can trust
            </span>
            <div className="h-[1.5px] w-[120px] bg-[#C29150]"></div>
          </div>

          {/* ---------- MAIN HEADING ---------- */}
          <h2
            className="text-[42px] sm:text-[54px] leading-tight mb-6"
            style={{
              fontFamily: '"DM Serif Display", serif',
              fontWeight: 400,
            }}
          >
            Ready to Start Your Journey?
          </h2>

          {/* ---------- PARAGRAPHS ---------- */}
          <p className="text-gray-700 text-[16px] leading-relaxed mb-5">
            We understand that deciding to undergo facelift surgery is a major
            decision. Our experienced team is dedicated to providing expert
            guidance and support throughout your journey.
          </p>

          <p className="text-gray-700 text-[16px] leading-relaxed mb-5">
            From your initial consultation to post-operative care, we strive to
            ensure your comfort and satisfaction.
          </p>

          <p className="text-gray-700 text-[16px] leading-relaxed mb-10">
            Contact us today to schedule your consultation and take the first
            step toward a rejuvenated and more youthful you.
          </p>

          {/* ---------- ICON FEATURES ---------- */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="flex items-start gap-3">
              <FaGlobeAmericas className="text-[#C29150] text-[22px] mt-1" />
              <p className="text-[16px] text-[#0D1B2A] leading-snug">
                World class treatments & surgical techniques
              </p>
            </div>

            <div className="flex items-start gap-3">
              <FaComputer className="text-[#C29150] text-[22px] mt-1" />
              <p className="text-[16px] text-[#0D1B2A] leading-snug">
                Free private online consultations with no obligation
              </p>
            </div>

            <div className="flex items-start gap-3">
              <FaBuilding className="text-[#C29150] text-[22px] mt-1" />
              <p className="text-[16px] text-[#0D1B2A] leading-snug">
                Designed to high specifications with state of the art facilities
              </p>
            </div>

            <div className="flex items-start gap-3">
              <FaStar className="text-[#C29150] text-[22px] mt-1" />
              <p className="text-[16px] text-[#0D1B2A] leading-snug">
                UK’s foremost private independent medical practice
              </p>
            </div>
          </div>
        </div>

        {/* ---------- RIGHT SIDE IMAGE ---------- */}
        <div className="relative rounded-lg overflow-hidden">
          <Image
            src="/readyto.webp" // replace with your actual image path
            alt="Consultation Session"
            width={700}
            height={500}
            className="object-cover w-full h-auto rounded-lg shadow-md"
            priority
          />
        </div>
      </div>
    </section>
  );
};

export default ReadyToStartJourney;
