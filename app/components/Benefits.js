import Image from "next/image";

const FaceliftBenefitsSection = () => {
  return (
    <section className="w-full bg-white py-20 px-6 sm:px-10 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* ---------- LEFT: IMAGE ---------- */}
        <div className="w-full h-auto rounded-lg overflow-hidden">
          <Image
            src="/thirdimage.webp" // replace with your image
            alt="Facelift procedure at Leeds Private Hospital"
            width={800}
            height={600}
            className="w-full h-auto object-cover rounded-md"
          />
        </div>

        {/* ---------- RIGHT: TEXT CONTENT ---------- */}
        <div className="text-left">
          {/* Small Copper Subtitle */}
          <div className="flex items-center gap-4 mb-3">
            <h4 className="text-[#C29150] uppercase tracking-[0.25em] text-[14px]">
              Why Choose Us
            </h4>
            <div className="w-[60px] h-[2px] bg-[#C29150]"></div>
          </div>

          {/* Main Heading */}
          <h2 className="font-dmserif text-[36px] sm:text-[42px] md:text-[48px] text-[#0D1B2A] mb-6 leading-tight">
            The Benefits of a Facelift <br />
            at Leeds Private Hospital
          </h2>

          {/* Paragraph */}
          <p className="text-gray-700 text-[17px] leading-relaxed mb-6">
            Our surgeons employ advanced techniques that focus on achieving
            natural-looking results. Whether you’re looking to address sagging
            skin, loss of volume, or redefine your jawline and neck, the
            benefits of facelift surgery include:
          </p>

          {/* Bullet List */}
          <ul className="list-disc list-inside text-gray-800 text-[17px] space-y-3 mb-8">
            <li>A more youthful, contoured facial appearance</li>
            <li>
              Long-lasting results that align with your natural facial structure
            </li>
            <li>Reduced wrinkles and a smoother complexion</li>
          </ul>

          {/* Additional Paragraph */}
          <p className="text-gray-700 text-[17px] leading-relaxed mb-10">
            For patients with more specific concerns, we also offer mini
            facelifts and neck lifts, providing a less invasive option with
            shorter recovery times.
          </p>

          {/* Button */}
          <button className="text-[#0D1B2A] uppercase tracking-[0.25em] border-b-[2px] border-[#C29150] pb-1 hover:text-[#C29150] transition-all duration-300">
            Get in Touch
          </button>
        </div>
      </div>
    </section>
  );
};

export default FaceliftBenefitsSection;
