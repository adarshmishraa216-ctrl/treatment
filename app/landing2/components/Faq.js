"use client";
import { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";

const faqs = [
  {
    question: "What is the recovery time for rhinoplasty?",
    answer:
      "Recovery varies, but most patients experience reduced swelling and bruising within 1 to 2 weeks. Full results can take several months as the nose heals and settles into its final shape.",
  },
  {
    question: "Will there be visible scarring after rhinoplasty?",
    answer:
      "Our surgeons use advanced techniques to minimise scarring, typically making incisions inside the nostrils or in discrete locations where scars are less noticeable.",
  },
  {
    question: "Can rhinoplasty fix breathing problems?",

    answer:
      "Yes, rhinoplasty can address functional issues such as a deviated septum or other structural abnormalities that hinder breathing, often alongside cosmetic enhancements.",
  },
  {
    question: "Is rhinoplasty painful?",
    answer:
      "During the procedure, patients are under anaesthesia, so there is no pain. Post-operative discomfort is typically mild and can be managed with prescribed pain relief.",
  },
  {
    question: "What is the difference between open and closed rhinoplasty?",
    answer:
      "In open rhinoplasty, a small incision is made across the columella for better visibility and control. Closed rhinoplasty involves incisions made inside the nostrils, leaving no visible scars. The choice depends on the complexity of the surgery and patient needs.",
  },
 
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-[#F5F1E8] py-20 px-6 sm:px-10 md:px-16 lg:px-24">
      {/* TITLE */}
      <div className="text-center mb-12">
        <div className="flex justify-center items-center gap-4 mb-3">
          <div className="w-[80px] h-[2px] bg-[#C29150]"></div>
          <span className="uppercase text-[#C29150] tracking-[0.25em] text-[14px]">
            Read Our
          </span>
          <div className="w-[80px] h-[2px] bg-[#C29150]"></div>
        </div>

        <h2
          className="text-[40px] sm:text-[48px] text-[#0D1B2A]"
          style={{ fontFamily: '"DM Serif Display", serif' }}
        >
          Frequently Asked Questions
        </h2>
      </div>

      {/* FAQ LIST */}
      <div className="max-w-6xl mx-auto space-y-6">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="bg-[#F0E9D8] p-6 border border-[#E4DCC7] rounded-md cursor-pointer"
            onClick={() => toggleFAQ(index)}
          >
            {/* QUESTION */}
            <div className="flex justify-between items-center">
              <h3
                className="text-[22px] font-semibold text-[#0D1B2A]"
                style={{ fontFamily: '"DM Serif Display", serif' }}
              >
                {faq.question}
              </h3>

              {/* Toggle Icon */}
              {openIndex === index ? (
                <FaMinus className="text-[#0D1B2A]" />
              ) : (
                <FaPlus className="text-[#0D1B2A]" />
              )}
            </div>

            {/* ANSWER */}
            {openIndex === index && (
              <p className="mt-4 text-[#0D1B2A] leading-relaxed text-[16px]">
                {faq.answer}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
