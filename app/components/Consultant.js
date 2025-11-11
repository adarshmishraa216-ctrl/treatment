import Image from "next/image";
import { FaCheckCircle } from "react-icons/fa";
import { BsArrowRight } from "react-icons/bs";

const BookConsultation = () => {
  const consultations = [
    {
      title: "Phone/Video Consultation (Free)",
      description:
        "Connect with our Practice Manager from the comfort of your own home. This phone or video call allows you to share your concerns, explore treatment options, and receive guidance.",
      color: "bg-[#8B5CF6]",
    },
    {
      title: "Face-to-Face Consultation (Free)",
      description:
        "Meet with our Practice Manager in person at Leeds Private Hospital. During this session, we’ll listen to your concerns, discuss your goals, and provide expert guidance.",
      color: "bg-[#3B82F6]",
    },
    {
      title: "Surgeon Consultation (£250, Deducted From Procedure)",
      description:
        "Book a detailed session with our Lead Surgeon for an in-depth discussion of your treatment plan. This premium consultation gives you the opportunity to speak directly with your surgeon.",
      color: "bg-[#22C55E]",
    },
  ];

  return (
    <section className="relative overflow-hidden py-28 px-6 sm:px-10 md:px-16 lg:px-24">
      {/* ---------- BACKGROUND IMAGE ---------- */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/conssultant.resize"
          alt="Hospital Building Background"
          fill
          className="object-cover object-center opacity-35"
          priority
        />
      </div>

      {/* ---------- INNER GOLDEN BORDER ---------- */}
      <div className="absolute inset-4 sm:inset-6 border border-[#C29150] rounded-none pointer-events-none"></div>

      <div className="max-w-7xl mx-auto text-center relative z-10">
        {/* ---------- GOLDEN SUBHEADING ---------- */}
        <div className="flex justify-center items-center gap-4 mb-5">
          <div className="w-[90px] h-[1.5px] bg-[#C29150]"></div>
          <span className="uppercase text-[#C29150] tracking-[0.25em] text-[14px]">
            Get in Touch
          </span>
          <div className="w-[90px] h-[1.5px] bg-[#C29150]"></div>
        </div>

        {/* ---------- MAIN HEADING ---------- */}
        <h2
          className="text-[46px] sm:text-[54px] text-[#0D1B2A] mb-6 leading-tight font-normal"
          style={{
            fontFamily: '"DM Serif Display", serif',
          }}
        >
          Book A Consultation
        </h2>

        {/* ---------- SUBTEXT ---------- */}
        <p className="text-[#4B5563] text-[17px] leading-[1.9] max-w-2xl mx-auto mb-14">
          We treat you to an experience that’s second-to-none in an environment
          where comfort and luxury meets clinical excellence. Get started today.
        </p>

        {/* ---------- ICON ROW ---------- */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-12 mb-20">
          <div className="flex items-center gap-3 text-[#0D1B2A] font-medium text-[17px] leading-relaxed">
            <FaCheckCircle className="text-[#C29150] text-[20px]" />
            Expert surgeon led advice
          </div>
          <div className="flex items-center gap-3 text-[#0D1B2A] font-medium text-[17px] leading-relaxed">
            <FaCheckCircle className="text-[#C29150] text-[20px]" />
            Free private consultation
          </div>
          <div className="flex items-center gap-3 text-[#0D1B2A] font-medium text-[17px] leading-relaxed">
            <FaCheckCircle className="text-[#C29150] text-[20px]" />
            Transparent quote & pricing
          </div>
        </div>

        {/* ---------- FLOATING WHITE CARD ---------- */}
        <div
          className="
            bg-white shadow-lg rounded-xl p-10 
            grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto 
            backdrop-blur-sm
            relative
            md:translate-y-0
            sm:px-6
            -mb-12 sm:mb-0
            sm:mt-0
            mt-10
          "
        >
          {consultations.map((item, index) => (
            <div
              key={index}
              className="group bg-white hover:bg-[#FAFAFA] border border-gray-100 rounded-lg p-6 text-left flex flex-col justify-between transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div
                  className={`w-4 h-4 ${item.color} rounded-full mt-1.5`}
                ></div>
                <div className="flex-1">
                  <h3 className="text-[#0D1B2A] font-semibold text-[17px] mb-2 group-hover:text-[#C29150] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-[15px] leading-[1.9]">
                    {item.description}
                  </p>
                </div>
                <BsArrowRight className="text-[#0D1B2A] text-[18px] opacity-70 group-hover:translate-x-1 transition-transform duration-300" />
              </div>
            </div>
          ))}
        </div>

        {/* ---------- BOTTOM TEXT ---------- */}
        <div className="mt-20 sm:mt-16">
          <p className="text-[#0D1B2A] text-[16px] mb-2">OR</p>
          <span className="uppercase text-[#0D1B2A] tracking-[0.25em] font-medium text-[14px] border-b-[1.5px] border-[#C29150] pb-[2px]">
            Get in Touch
          </span>
        </div>
      </div>
    </section>
  );
};

export default BookConsultation;
