"use client";
import Image from "next/image";
import { FaCheckCircle } from "react-icons/fa";
import { BsArrowRight } from "react-icons/bs";
import { motion } from "framer-motion";

const BookConsultation = () => {
  const consultations = [
    {
      title: "Phone / Video Consultation (Free)",
      description:
        "Connect with our Practice Manager from the comfort of your home. Discuss your goals, share concerns, and receive guidance through a video or phone consultation.",
      color: "bg-[#8B5CF6]",
    },
    {
      title: "Face-to-Face Consultation (Free)",
      description:
        "Meet our Practice Manager in person at Leeds Private Hospital. We’ll understand your goals, answer questions, and discuss personalised treatment options.",
      color: "bg-[#3B82F6]",
    },
    {
      title: "Surgeon Consultation (£250, Deducted from Procedure)",
      description:
        "Book a private session with our Lead Surgeon for a detailed treatment discussion. The consultation fee is fully deducted from your procedure cost.",
      color: "bg-[#22C55E]",
    },
  ];

  return (
    <section
      id="consultation-section"
      className="relative overflow-hidden py-24 sm:py-28 px-6 sm:px-10 md:px-16 lg:px-24"
    >
      {/* ---------- BACKGROUND IMAGE ---------- */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/conssultant.resize" // ✅ keep your image as-is
          alt="Leeds Private Hospital Background"
          fill
          className="object-cover object-center opacity-30"
          priority
        />

        {/* ---------- Soft fading overlay ---------- */}
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/85 to-transparent" />
      </div>

      {/* ---------- INNER GOLD BORDER ---------- */}
      <div className="absolute inset-6 border border-[#C29150] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto text-center relative z-10">
        {/* ---------- GOLDEN SUBHEADING ---------- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex justify-center items-center gap-4 mb-6"
        >
          <div className="w-[80px] h-[1.5px] bg-[#C29150]" />
          <span className="uppercase text-[#C29150] tracking-[0.25em] text-[13px]">
            Get in Touch
          </span>
          <div className="w-[80px] h-[1.5px] bg-[#C29150]" />
        </motion.div>

        {/* ---------- MAIN HEADING ---------- */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          viewport={{ once: true }}
          className="text-[42px] sm:text-[52px] text-gray-950 mb-5 font-normal leading-tight"
          style={{ fontFamily: '"DM Serif Display", serif' }}
        >
          Book a Consultation
        </motion.h2>

        {/* ---------- SUBTEXT ---------- */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-[#4B5563] text-[17px] leading-[1.8] max-w-2xl mx-auto mb-14"
        >
          Experience exceptional care in a calm and comfortable environment
          where clinical excellence meets luxury. Begin your journey today.
        </motion.p>

        {/* ---------- CHECK ICON ROW ---------- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row justify-center items-center gap-8 sm:gap-12 mb-20"
        >
          <div className="flex items-center gap-2 text-[#0D1B2A] text-[16px]">
            <FaCheckCircle className="text-[#C29150] text-[18px]" />
            Expert surgeon-led advice
          </div>
          <div className="flex items-center gap-2 text-[#0D1B2A] text-[16px]">
            <FaCheckCircle className="text-[#C29150] text-[18px]" />
            Free private consultation
          </div>
          <div className="flex items-center gap-2 text-[#0D1B2A] text-[16px]">
            <FaCheckCircle className="text-[#C29150] text-[18px]" />
            Transparent pricing & quote
          </div>
        </motion.div>

        {/* ---------- CONSULTATION CARDS ---------- */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="bg-white shadow-xl rounded-xl p-10 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto backdrop-blur-sm border border-gray-100"
        >
          {consultations.map((item, index) => (
            <div
              key={index}
              className="group bg-white border border-gray-100 rounded-lg p-6 text-left flex flex-col justify-between hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-start gap-3 mb-4">
                <div className={`w-4 h-4 ${item.color} rounded-full mt-1.5`} />
                <h3 className="text-[#0D1B2A] font-semibold text-[18px] leading-snug group-hover:text-[#C29150] transition-colors">
                  {item.title}
                </h3>
              </div>
              <p className="text-gray-600 text-[15px] leading-[1.8] mb-4">
                {item.description}
              </p>
              <BsArrowRight className="text-[#C29150] text-[20px] opacity-80 group-hover:translate-x-1 transition-transform duration-300" />
            </div>
          ))}
        </motion.div>

        {/* ---------- FOOTER CTA ---------- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-16 sm:mt-20"
        >
          {/* Visible inside border on mobile, below border on desktop */}
          <div className="block sm:hidden border border-[#C29150] mx-6 py-6 rounded-md bg-white/70 backdrop-blur-sm shadow-sm">
            <p className="text-[#0D1B2A] text-[15px] mb-2 font-light">OR</p>
            <span className="uppercase text-[#0D1B2A] tracking-[0.25em] font-medium text-[14px] border-b-2 border-[#C29150] pb-[2px]">
              Get in Touch
            </span>
          </div>

          {/* Desktop Version (outside border, as before) */}
          <div className="hidden sm:block">
            <p className="text-[#0D1B2A] text-[15px] mb-2 font-light">OR</p>
            <span className="uppercase text-[#0D1B2A] tracking-[0.25em] font-medium text-[14px] border-b-2 border-[#C29150] pb-[2px]">
              Get in Touch
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BookConsultation;
