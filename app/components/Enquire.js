import Image from "next/image";
import { FaCheckCircle } from "react-icons/fa";
import { BsArrowRight } from "react-icons/bs";

const EnquireToday = () => {
  const consultations = [
    {
      title: "Phone/Video Consultation (Free)",
      description:
        "Connect with our Practice Manager from the comfort of your home to share your concerns and explore options.",
      color: "bg-[#8B5CF6]", // purple
      link: "#",
    },
    {
      title: "Face-to-Face Consultation (Free)",
      description:
        "Meet our Practice Manager in person at Leeds Private Hospital to discuss your goals and receive guidance.",
      color: "bg-[#3B82F6]", // blue
      link: "#",
    },
    {
      title: "Surgeon Consultation (£250, Deducted From Procedure)",
      description:
        "Book a detailed session with our Lead Surgeon for an in-depth discussion of your treatment plan.",
      color: "bg-[#22C55E]", // green
      link: "#",
    },
  ];

  return (
    <section className="relative bg-white py-12 px-6 sm:px-10 md:px-16 lg:px-24 overflow-hidden">
      {/* ---------- Background Image ---------- */}
      <div className="absolute inset-0 z-10">
        <Image
          src="/enquiry-image2.jpg"
          alt="Consultation Background"
          fill
          className="object-cover object-center opacity-40 blur-sm scale-x-[-1]"
          priority
        />
        <div className="absolute inset-0 bg-white/20"></div>
      </div>

      {/* ---------- Inner Golden Border Container ---------- */}
      <div className="relative border-[2px] border-[#C29150] rounded-xl p-8 sm:p-10 md:p-12 shadow-lg backdrop-blur-sm z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* ---------- LEFT SIDE ---------- */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-[50px] h-[2px] bg-[#C29150]"></div>
              <span className="uppercase text-[#C29150] tracking-[0.2em] text-[13px]">
                Get in Touch
              </span>
            </div>

            <h2 className="font-dmserif text-[38px] sm:text-[48px] leading-tight text-[#0D1B2A] mb-4">
              Enquire Today
            </h2>

            <p className="text-gray-700 text-[16px] mb-6 max-w-lg">
              Get in touch with our team — we’re happy to help and answer any of
              your questions.
            </p>

            <ul className="space-y-3 text-[16px] text-[#0D1B2A] font-medium">
              <li className="flex items-center gap-2">
                <FaCheckCircle className="text-[#C29150] text-[18px]" />
                Expert surgeon led advice
              </li>
              <li className="flex items-center gap-2">
                <FaCheckCircle className="text-[#C29150] text-[18px]" />
                Free private consultation
              </li>
              <li className="flex items-center gap-2">
                <FaCheckCircle className="text-[#C29150] text-[18px]" />
                Transparent quote & pricing
              </li>
            </ul>
          </div>

          {/* ---------- RIGHT SIDE ---------- */}
          <div className="bg-white/90 backdrop-blur-md rounded-lg shadow-md p-6 grid grid-cols-1 md:grid-cols-2 gap-6 border">
            {consultations.map((item, index) => (
              <a
                key={index}
                href={item.link}
                className="group relative rounded-lg p-5 hover:bg-[#F9F9F9] hover:shadow transition-all duration-300 cursor-pointer"
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`w-4 h-4 ${item.color} rounded-full mt-1 shadow-sm`}
                  ></div>
                  <div className="flex-1">
                    <h3 className="text-[#0D1B2A] font-semibold text-[16px] mb-1 group-hover:text-[#C29150]">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-[14px] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <BsArrowRight className="text-[#0D1B2A] text-base opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EnquireToday;
