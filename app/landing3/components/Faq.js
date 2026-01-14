"use client";
import { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";

const faqs = [
  {
    question: "How long does the surgery take?",
    answer:
      "Blepharoplasty typically takes between 1 to 2 hours, depending on whether you are having upper eyelid surgery, lower eyelid surgery, or both. Your surgeon will give you a more specific time estimate based on your individual treatment plan."
  },
  {
    question: "What type of anaesthesia is used during blepharoplasty?",
    answer:
      "The surgery can be performed under local anaesthetic with sedation or general anaesthetic. The best option for you will be discussed during your consultation, based on your health, preferences, and the extent of the surgery."
  },
  {
    question: "How long do the results of blepharoplasty last?",
    answer:
      "The results of blepharoplasty are long-lasting, with many patients enjoying the benefits for several years. Although the natural ageing process will continue, the improvements achieved through surgery are generally maintained over time."
  },
  {
    question: "Will there be any visible scarring?",
    answer:
      "Our surgeons make incisions in the natural creases of the eyelids or along the lash line to minimise visible scarring. Any scars are usually very discreet and fade over time, making them difficult to notice."
  },
    {
    question: "Can I combine blepharoplasty with other procedures?",

    answer:
      "Yes, many patients choose to combine blepharoplasty with other cosmetic procedures, such as a facelift or non-surgical treatments like dermal fillers, to achieve a more comprehensive rejuvenation. During your consultation, your surgeon will discuss the best options for you."
  },
    {
    question: "Is blepharoplasty suitable for men?",
    answer:
      "Yes, blepharoplasty is suitable for both men and women. For male patients, the surgery is tailored to maintain masculine features while subtly refreshing the appearance of the eyes."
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
              <h3 className="text-[22px] font-semibold text-[#0D1B2A]" style={{ fontFamily: '"DM Serif Display", serif' }}>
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
