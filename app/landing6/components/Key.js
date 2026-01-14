"use client";

import { useState, useEffect } from "react";
import { FaTimes } from "react-icons/fa";
import { InlineWidget } from "react-calendly";

export default function TransplantCardsSection() {
  const [open, setOpen] = useState(false);

  // Disable scroll when drawer is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
    return () => (document.body.style.overflow = "auto");
  }, [open]);

  return (
    <>
      <section className="w-full bg-[#E8FAFF] py-20 px-5 sm:px-10 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto">

          {/* ======================= GRID ======================= */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

            {/* ========= BEARD CARD ========= */}
            <div className="bg-white rounded-2xl shadow-sm p-8 sm:p-10 text-center">
              <div className="flex justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 316 276.85" className="w-20 h-20">
                  <path fill="#41c1ed" d="M0,132.75V114.27a11.85,11.85,0,0,0,.52-2Q1.81,94.4,3.05,76.59q2.46-35,4.92-70c.27-3.78,2.37-6,5.82-6.48s6,1.17,7.28,4.76S23.49,12.25,24.7,16C31.31,36,37.7,56.14,46.89,75.24,50.76,83.3,55,91.14,61.21,97.75c3.21,3.43,6.28,3.71,10.12,1.07.84-.59,1.64-1.23,2.48-1.83C112.07,70,153.72,62.49,198.86,75.36c16.48,4.69,31.38,12.63,45.07,22.89,4.64,3.48,7.67,3.18,11.47-1.18A67.76,67.76,0,0,0,260.83,90c8.15-12.33,13.73-25.91,18.66-39.73,5.34-15,10.19-30.09,15.29-45.14,1.29-3.8,3.92-5.51,7.41-5s5.54,2.77,5.84,6.78c.28,3.69.53,7.38.79,11.06q2.67,37.94,5.35,75.87c.5,6.83,1.22,13.65,1.83,20.48v18.48a14.92,14.92,0,0,0-.54,2.36A120,120,0,0,1,304.15,178a303.69,303.69,0,0,1-43.35,67c-17,19.72-38.76,30.68-64.88,31.36q-37.59,1-75.24,0c-28-.73-50.67-13-68.32-34.64a343.09,343.09,0,0,1-33.7-50.31c-7.17-12.89-13.09-26.24-15.88-40.8C1.65,144.71.92,138.71,0,132.75Z"/>
                </svg>
              </div>

              <h3 className="text-[#1B1F53] font-bold text-[24px] sm:text-[26px] mb-4">
                Beard Transplants
              </h3>
              <p className="text-[#4F5671] text-[15px] sm:text-[16px] leading-relaxed">
                Beard transplants are requested by patients who wish for either fuller beard hair, or a more even growth pattern. Beard transplants can also be used to cover acne scars or other facial scarring. The donor areas used for beard transplants are commonly found on the scalp or chest.
              </p>
            </div>

            {/* ========= EYELASH CARD ========= */}
            <div className="bg-white rounded-2xl shadow-sm p-8 sm:p-10 text-center">
              <div className="flex justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340.88 212.15" className="w-20 h-20">
                  <path fill="#41c1ed" d="M340.88,81.5a238.58,238.58,0,0,0-41-22.51,168.6,168.6,0,0,0-77.52-13.28,157.55,157.55,0,0,0-54.48,13.86c-26.39,11.9-52.69,24-79.08,35.88-13.43,6-27.07,11.62-41.66,14.29-13,2.38-25.63,1.82-37.08-5.9-13.78-9.3-13.43-28.63,1.12-36.61C56.6,42.33,103.5,20.89,153.92,8.07c20.5-5.22,41.35-9.2,62.55-7.78,52.08,3.5,93.69,25.1,120,71.88C338.14,75.16,339.42,78.38,340.88,81.5Z"></path><path className="cls-1" d="M120.69,181l-15.32-6.08c-2.59,4.13-5.27,8.28-7.82,12.51-1.45,2.41-3.34,3.68-6.19,3-3.43-.76-4.71-4.28-2.69-7.75,2.44-4.19,5.06-8.27,7.52-12.26-5.81-4.5-11.47-8.58-16.71-13.13a7.51,7.51,0,0,1-2-5.84c.52-3.56,4.93-4.22,8.42-1.74,6.1,4.34,12,9.1,18.46,12.74,54,30.32,123.17,7.91,149.36-48.2.58-1.24,1.14-2.5,1.78-3.71,1.41-2.67,3.53-3.86,6.49-2.69,2.72,1.07,3.89,3.86,2.53,6.81-3,6.44-6.22,12.76-9.6,19.64,3.44,2.22,7.36,4.56,11.07,7.2,1.43,1,3.08,2.61,3.34,4.16s-.75,4.05-2,4.68a7.17,7.17,0,0,1-5.81,0c-4.49-2.35-8.68-5.31-13-8.07l-11.19,12.13q5,5.19,10,10.43c1,1.08,2.14,2.11,3.08,3.28,1.8,2.26,1.91,4.71-.19,6.75a4.73,4.73,0,0,1-7.06,0c-3.7-3.55-7.17-7.32-10.7-11-.86-.9-1.57-1.94-2.38-3L214.2,171.44c3.22,5.75,6.55,11.32,9.44,17.11a7.88,7.88,0,0,1,.37,5.92c-1.61,3.72-6.37,3.43-8.66-.42-3-5.05-5.88-10.17-8.56-15.39-1.25-2.44-2.51-2.74-5-1.7-4.46,1.89-9.1,3.36-14.26,5.22,1.19,5.42,2.38,11,3.61,16.49.35,1.58.84,3.14,1.13,4.73.59,3.19-.94,5.89-3.68,6.38-3.28.59-5.34-1-6.09-4.11-1.44-5.94-2.73-11.92-4.1-17.87-.25-1.07-.61-2.12-.94-3.27-5.72.52-11.3.91-16.83,1.65-.75.1-1.74,1.91-1.83,3-.46,5.1-.63,10.23-.93,15.34a20.78,20.78,0,0,1-.33,3.35c-.66,3-2.51,4.65-5.63,4.22-2.89-.4-4.35-2.36-4.22-5.25.25-5.87.63-11.73.94-17.59,0-.87,0-1.73,0-2.85-5.62-.89-11.22-1.86-16.86-2.54-.65-.07-1.83,1.4-2.18,2.36-1.66,4.57-3.09,9.22-4.63,13.84-1.45,4.33-3.82,6.08-6.86,5.1s-4.08-3.86-2.71-8.09C117.15,191.75,118.9,186.44,120.69,181Z" />
                </svg>
              </div>

              <h3 className="text-[#1B1F53] font-bold text-[24px] sm:text-[26px] mb-4">
                Eyelash Transplants
              </h3>
              <p className="text-[#4F5671] text-[15px] sm:text-[16px] leading-relaxed">
                Eyebrow transplants can be required as a result of overplucking, scarring and chemical burns, as well as alopecia. Eyebrow transplants can be used to increase the definition and density, or alter the shape of the eyebrow. Common donor areas include the scalp, the legs, and the arms.
              </p>
            </div>

            {/* ========= EYEBROW CARD ========= */}
            <div className="bg-white rounded-2xl shadow-sm p-8 sm:p-10 text-center">
              <div className="flex justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 254.98 111.79" className="w-20 h-20">
                  <path fill="#41c1ed" d="M47.57,54.21l-18-12.44C25,46.34,20.29,50.91,15.73,55.61c-2.59,2.68-5.43,3.76-8.92,2.09-4.2-2-4.81-7-1.16-10.84,4.41-4.68,9-9.17,13.39-13.61-6.17-7.54-12.26-14.51-17.68-22C-.07,9.32-.4,5.45.5,3.14c1.75-4.46,7.64-4,11.41.27C18.5,10.83,24.67,18.74,32,25.4c60.77,55.33,156.89,47,207.53-17.7,1.12-1.43,2.22-2.89,3.41-4.26,2.62-3,5.72-3.95,9.2-1.55,3.19,2.2,3.88,6.15,1.23,9.57C247.57,18.89,241.5,26.1,235.07,34c3.79,3.89,8.16,8.09,12.16,12.61,1.55,1.76,3.2,4.3,3.08,6.38s-2.18,5-3.94,5.46a9.54,9.54,0,0,1-7.51-1.7c-5.11-4.39-9.64-9.47-14.46-14.34L206.31,54.74l9.81,16.47c1,1.71,2.14,3.37,3,5.16,1.66,3.47,1.06,6.66-2.26,8.67-3.49,2.11-6.95,1.27-9.14-2.08-3.72-5.69-7.08-11.61-10.53-17.47-.84-1.42-1.44-3-2.19-4.56l-23.66,8.91c2.44,8.4,5.08,16.6,7.09,25a10.49,10.49,0,0,1-1.28,7.77c-3.2,4.32-9.27,2.52-11.08-3.14C163.7,92,161.5,84.52,159.59,77c-.89-3.54-2.42-4.3-5.92-3.69-6.33,1.11-12.77,1.62-20,2.48-.09,7.37-.2,14.89-.27,22.41,0,2.15.16,4.31.06,6.45-.2,4.3-3,7.34-6.68,7.16-4.41-.22-6.59-2.9-6.64-7.15-.09-8.1,0-16.21,0-24.32,0-1.47-.15-2.93-.24-4.5-7.55-1-14.88-2.21-22.25-2.91-1-.09-2.82,1.95-3.27,3.33-2.11,6.45-3.87,13-5.78,19.55A27,27,0,0,1,87.22,100c-1.74,3.66-4.64,5.27-8.53,3.78-3.63-1.39-4.93-4.35-3.9-8.06,2.08-7.51,4.32-15,6.47-22.46.32-1.1.53-2.23.86-3.68-7-2.83-14-5.76-21-8.32-.81-.29-2.78,1.26-3.52,2.4-3.51,5.42-6.75,11-10.12,16.51-3.17,5.17-6.76,6.72-10.4,4.55S32.93,78.52,36,73.45C39.77,67.1,43.61,60.76,47.57,54.21Z" />
                </svg>
              </div>

              <h3 className="text-[#1B1F53] font-bold text-[24px] sm:text-[26px] mb-4">
                Eyebrow Transplants
              </h3>
              <p className="text-[#4F5671] text-[15px] sm:text-[16px] leading-relaxed">
                An eyelash transplant uses different placement techniques than other hair transplants, requiring a higher level of surgical precision. As a result, sessions are shorter with 24 to 40 eyelashes implanted over a three-hour period.
              </p>
            </div>
          </div>

          {/* ======================= BUTTON ======================= */}
          <div className="flex justify-center mt-14 sm:mt-16">
            <button
              onClick={() => setOpen(true)}
              className="px-10 py-4 text-[16px] sm:text-[15px] rounded-full border border-[#26A6C9]
              text-[#1B1F53] font-semibold hover:bg-[#26A6C9] hover:text-white transition-all duration-300"
            >
              BOOK APPOINTMENT
            </button>
          </div>
        </div>
      </section>

      {/* ======================= DRAWER ======================= */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-end z-[99999]"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full sm:max-w-[1100px] h-[92vh] sm:h-[95vh] bg-white rounded-t-[28px]
                       shadow-[0_-8px_30px_rgba(0,0,0,0.45)] p-4 pt-2 overflow-hidden animate-slideUp"
            onClick={(e) => e.stopPropagation()}
          >
            {/* CLOSE BUTTON */}
            <div className="flex justify-end mb-3">
              <button
                onClick={() => setOpen(false)}
                className="text-[#0D1B2A] text-2xl p-2 rounded-full hover:bg-black/5"
              >
                <FaTimes />
              </button>
            </div>

            <div className="rounded-xl overflow-hidden h-full">
              <InlineWidget
                url="https://calendly.com/leedsprivatehospital-info/phone-video-consultation"
                styles={{ height: "100%" }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Animation */}
      <style>{`
        @keyframes slideUp {
          from { transform: translateY(100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-slideUp {
          animation: slideUp 0.35s ease-out;
        }
      `}</style>
    </>
  );
}
