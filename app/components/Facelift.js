import Image from "next/image";
import { FaCheckCircle } from "react-icons/fa";

const FaceliftIntro = () => {
  return (
    <section className="w-full bg-white py-16 px-6 sm:px-10 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* ---------- LEFT: IMAGE ---------- */}
        <div className="w-full h-auto rounded-lg overflow-hidden">
          <Image
            src="/first-image.webp" // replace with your image path
            alt="Facelift patient"
            width={800}
            height={600}
            className="w-full h-auto object-cover rounded-md"
          />
        </div>

        {/* ---------- RIGHT: TEXT CONTENT ---------- */}
        <div className="text-left">
          {/* Small Copper Title */}
          <div className="flex items-center gap-4 mb-3">
            <h4 className="text-[#C29150] uppercase tracking-[0.25em] text-[14px]">
              The Procedure
            </h4>
            <div className="w-[60px] h-[2px] bg-[#C29150]"></div>
          </div>

          {/* Main Heading */}
          <h2 className="font-dmserif text-[36px] sm:text-[42px] md:text-[48px] text-[#0D1B2A] mb-6">
            What is a Facelift?
          </h2>

          {/* Paragraph */}
          <p className="text-gray-700 text-[17px] leading-relaxed mb-6">
            A facelift, also known as rhytidectomy, is a cosmetic surgical
            procedure designed to reduce the visible signs of ageing on the face
            and neck. We offer a variety of facelift techniques that focus on
            tightening sagging skin, restoring lost volume, and enhancing facial
            contours.
          </p>

          {/* Bullet List */}
          <ul className="text-gray-800 text-[17px] space-y-3 mb-8">
            <li className="flex items-start gap-3">
              <FaCheckCircle className="text-[#C29150] text-lg mt-[4px]" />
              Loose, sagging skin
            </li>
            <li className="flex items-start gap-3">
              <FaCheckCircle className="text-[#C29150] text-lg mt-[4px]" />
              Wrinkles and deep creases
            </li>
            <li className="flex items-start gap-3">
              <FaCheckCircle className="text-[#C29150] text-lg mt-[4px]" />
              Loss of jawline definition
            </li>
            <li className="flex items-start gap-3">
              <FaCheckCircle className="text-[#C29150] text-lg mt-[4px]" />
              Neck banding or “turkey neck”
            </li>
          </ul>

          {/* Button */}
          <button className="text-[#0D1B2A] uppercase tracking-[0.25em] border-b-[2px] border-[#C29150] pb-1 hover:text-[#C29150] transition-all duration-300">
            Get in Touch
          </button>
        </div>
      </div>
    </section>
  );
};

export default FaceliftIntro;
