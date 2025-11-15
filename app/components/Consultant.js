"use client";

import Image from "next/image";
import { FaCheckCircle } from "react-icons/fa";
import { BsArrowRight } from "react-icons/bs";
import { InlineWidget } from "react-calendly";
import { FaTimes } from "react-icons/fa";
import { useState, useEffect } from "react";

const BookConsultation = () => {
  const [open, setOpen] = useState(false);
  const [calendlyUrl, setCalendlyUrl] = useState("");

  // Disable scroll when drawer is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
    return () => (document.body.style.overflow = "auto");
  }, [open]);

  const items = [
    {
      title: "Phone / Video Consultation (Free)",
      description: "Connect with our Practice Manager from your home.",
      color: "bg-[#8B5CF6]",
      calendly: "https://calendly.com/adarshmishraa216/30min",
    },
    {
      title: "Face-to-Face Consultation (Free)",
      description: "Meet our Practice Manager in person.",
      color: "bg-[#3B82F6]",
      calendly: "https://calendly.com/adarshmishraa216/30min",
    },
    {
      title: "Surgeon Consultation (£250)",
      description: "Private session with our Lead Surgeon.",
      color: "bg-[#22C55E]",
      calendly: "https://calendly.com/adarshmishraa216/30min",
    },
  ];

  // Open Calendly Drawer
  const openDrawer = (url) => {
    setCalendlyUrl(url);
    setOpen(true);
  };

  return (
    <section
      id="consultation-section"
      className="relative overflow-hidden py-14 sm:py-28 px-6 sm:px-10 md:px-16 lg:px-24"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/conssultant.resize"
          alt="Background"
          fill
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-transparent" />
      </div>

      {/* Border */}
      <div className="absolute inset-6 border border-[#C29150] hidden sm:block -z-10"></div>

      <div className="max-w-7xl mx-auto text-center relative">
        {/* Subheading */}
        <div className="flex justify-center items-center gap-4 mb-6">
          <div className="w-[80px] h-[1.5px] bg-[#C29150]" />
          <span className="text-[#C29150] tracking-[0.25em] text-xs uppercase">
            Get in Touch
          </span>
          <div className="w-[80px] h-[1.5px] bg-[#C29150]" />
        </div>

        {/* Heading */}
        <h2
          className="text-[40px] sm:text-[52px] font-normal text-gray-950 mb-5 leading-tight"
          style={{ fontFamily: '"DM Serif Display", serif' }}
        >
          Book online
        </h2>

        {/* Subtext */}
        <p className="text-[#4B5563] text-[17px] max-w-2xl mx-auto leading-[1.8] mb-8">
          Exceptional care in a calm and luxurious space.
        </p>

        {/* Checklist */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-6 sm:gap-12 mb-10">
          {[
            "Expert surgeon-led advice",
            "Free private consultation",
            "Transparent pricing & quote",
          ].map((text, i) => (
            <div key={i} className="flex items-center gap-2 text-[#0D1B2A]">
              <FaCheckCircle className="text-[#C29150]" />
              <span className="text-[16px]">{text}</span>
            </div>
          ))}
        </div>

        {/* MOBILE CARDS */}
        <div className="sm:hidden border border-[#C29150] rounded-lg p-4 bg-white/80 shadow-sm">
          <div className="grid gap-5">
            {items.map((item, index) => (
              <button
                key={index}
                onClick={() => openDrawer(item.calendly)}
                className="bg-white border border-gray-200 rounded-xl p-6 text-left shadow-sm hover:shadow-md hover:-translate-y-1 transition-all"
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className={`w-4 h-4 rounded-full ${item.color}`} />
                  <h3 className="font-semibold text-[#0D1B2A] text-[18px]">
                    {item.title}
                  </h3>
                </div>

                <p className="text-gray-600 text-[15px] mb-5">
                  {item.description}
                </p>

                <BsArrowRight className="text-[#C29150] text-[20px]" />
              </button>
            ))}
          </div>
        </div>

        {/* DESKTOP CARDS */}
        <div className="hidden sm:grid grid-cols-2 md:grid-cols-3 gap-6 mt-10">
          {items.map((item, index) => (
            <button
              key={index}
              onClick={() => openDrawer(item.calendly)}
              className="bg-white border border-gray-200 rounded-xl p-6 text-left shadow-sm hover:shadow-md hover:-translate-y-1 transition-all"
            >
              <div className="flex items-start gap-3 mb-3">
                <div className={`w-4 h-4 rounded-full ${item.color}`} />
                <h3 className="font-semibold text-[#0D1B2A] text-[18px]">
                  {item.title}
                </h3>
              </div>

              <p className="text-gray-600 text-[15px] mb-5">{item.description}</p>

              <BsArrowRight className="text-[#C29150] text-[20px]" />
            </button>
          ))}
        </div>
      </div>

      {/* -------------------- CALENDLY DRAWER -------------------- */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-end z-[9999999]"
          onClick={() => setOpen(false)}
        >
          <div
            className="
              w-full 
              sm:max-w-[800px]   /* DESKTOP WIDTH */
              h-[100vh] 
              bg-white 
              rounded-t-[28px]
              shadow-[0_-8px_30px_rgba(0,0,0,0.45)]
              p-4 overflow-hidden
              animate-slideUp
            "
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-2 px-1">
              <h2 className="text-lg font-semibold text-[#0D1B2A]">
                Book Consultation
              </h2>
              <button
                onClick={() => setOpen(false)}
                className="text-[#0D1B2A] text-xl p-2 rounded-full hover:bg-black/5"
              >
                <FaTimes />
              </button>
            </div>

            {/* Calendly Inside */}
            <div className="rounded-xl overflow-hidden">
              <InlineWidget
                url={calendlyUrl}
                styles={{
                  height: "80vh",
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Drawer Animation */}
      <style>{`
        @keyframes slideUp {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
        .animate-slideUp {
          animation: slideUp 0.35s ease-out;
        }
      `}</style>
    </section>
  );
};

export default BookConsultation;
