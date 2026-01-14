"use client";
import { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";

const faqs = [
  {
    question: "How does a forehead reduction work?​",
    answer:
      "Following the numbing of the forehead, incisions are carefully crafted along both the hairline and forehead, with the precise length pre-determined during your pre-surgery consultation. The surplus skin is then excised, and the incisions are meticulously stitched together. This process results in a forward shift of the hairline and a reduction in forehead size. The resulting scar is primarily concealed within the natural hairline, significantly diminishing its visibility as hair regrows."
  },
  {
    question: "Is the procedure safe?",
    answer:
      "Under local anaesthesia, we conduct a forehead reduction procedure. When performed by skilled plastic surgeons, this procedure is exceptionally safe. Following completion, patients can promptly return home without delay."
  },
  {
  question: "What can I expect during my consultation?",
  answer: `
Forehead reduction aims to harmonise facial proportions. Consider forehead reduction surgery if you:

• Desire to shorten a large forehead  
• Have undergone a recent brow lift  
• Seek to adjust your hairline forward or lower  
• Wish to alter facial proportions  

However, meeting these criteria doesn’t guarantee suitability. Successful outcomes hinge significantly on adequate scalp laxity. Unfortunately, a family history of pattern balding may exclude individuals from this procedure.
`
}
  
   
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-white py-20 px-6 sm:px-10 md:px-16 lg:px-24">
      <div className="text-center mb-12">
        <div className="flex justify-center items-center gap-4 mb-3">
          <div className="w-[80px] h-[2px] bg-[#1B1F53]"></div>
          <span className="uppercase text-[#00A1CC] tracking-[0.25em] text-[14px]">Frequently Asked</span>
          <div className="w-[80px] h-[2px] bg-[#1B1F53]"></div>
        </div>
        <h2 className="text-[40px] sm:text-[48px] text-[#0D1B2A]" style={{ fontFamily: '"DM Serif Display", serif' }}>
          Questions
        </h2>
      </div>

      <div className="max-w-6xl mx-auto space-y-6">
        {faqs.map((faq, index) => (
          <button
            key={index}
            onClick={() => toggleFAQ(index)}
            className="w-full text-left bg-white p-6 border border-[#0FC6F3] border-2 rounded-md"
          >
            <div className="flex justify-between items-center">
              <h3 className="text-[20px] font-semibold text-[#0D1B2A]" style={{ fontFamily: '"DM Serif Display", serif' }}>
                {faq.question}
              </h3>
              {openIndex === index ? (
                <FaMinus className="text-[#1B1F53]" />
              ) : (
                <FaPlus className="text-[#1B1F53]" />
              )}
            </div>
            {openIndex === index && (
              <p className="mt-4 text-[#0D1B2A] leading-relaxed text-[16px]">{faq.answer}</p>
            )}
          </button>
        ))}
      </div>
    </section>
  );
}