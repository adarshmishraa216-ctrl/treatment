import Image from "next/image";

const FaceRejuvenationSection = () => {
  return (
    <section className="w-full bg-white py-20 px-6 sm:px-10 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* ---------- LEFT: TEXT CONTENT ---------- */}
        <div className="text-left order-2 md:order-1">
          {/* Small Copper Subtitle */}
          <div className="flex items-center gap-4 mb-3">
            <h4 className="text-[#C29150] uppercase tracking-[0.25em] text-[14px]">
              The Procedure
            </h4>
            <div className="w-[60px] h-[2px] bg-[#C29150]"></div>
          </div>

          {/* Main Title */}
          <h2 className="font-dmserif text-[36px] sm:text-[42px] md:text-[48px] text-[#0D1B2A] mb-6 leading-tight">
            Face Rejuvenation & Contouring
          </h2>

          {/* Paragraph */}
          <p className="text-gray-700 text-[17px] leading-relaxed mb-6">
            As we reach our 40s and 50s, facial rejuvenation and contouring can
            help restore youthful vitality by reducing the appearance of lines,
            wrinkles, and sagging skin. This procedure can involve a full or
            partial facelift and neck lift, depending on the patient’s unique
            needs.
          </p>

          {/* Subheading */}
          <h3 className="text-[#0D1B2A] font-semibold text-[20px] mb-3">
            The Procedure
          </h3>

          {/* Additional Description */}
          <p className="text-gray-700 text-[17px] leading-relaxed mb-6">
            Each facelift is customised to the individual, involving small,
            discreet incisions around the hairline or behind the ears. The skin
            is tightened, excess skin is removed, and in some cases, the
            underlying muscles are adjusted to create long-lasting results. A
            mini facelift typically addresses the upper face, while a full
            facelift targets the mid-face, jawline, and neck.
          </p>

          <p className="text-gray-700 text-[17px] leading-relaxed mb-10">
            For more comprehensive rejuvenation, facelifts can be combined with
            other treatments such as eyelid surgery or skin resurfacing.
          </p>

          {/* Button */}
          <button className="text-[#0D1B2A] uppercase tracking-[0.25em] border-b-[2px] border-[#C29150] pb-1 hover:text-[#C29150] transition-all duration-300">
            Get in Touch
          </button>
        </div>

        {/* ---------- RIGHT: IMAGE ---------- */}
        <div className="order-1 md:order-2 w-full h-auto rounded-lg overflow-hidden">
          <Image
            src="/secondimage.webp" // Replace with your actual image
            alt="Face Rejuvenation and Contouring"
            width={800}
            height={600}
            className="w-full h-auto object-cover rounded-md"
          />
        </div>
      </div>
    </section>
  );
};

export default FaceRejuvenationSection;
