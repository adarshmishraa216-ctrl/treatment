"use client";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaFacebookF,
  FaWhatsapp,
  FaInstagram,
} from "react-icons/fa";

const TopHeading = () => {
  return (
    <div className="fixed top-0 left-0 w-full bg-[#0D1B2A] text-white flex flex-col sm:flex-row justify-between items-center px-4 sm:px-10 py-1.5 sm:py-2 text-sm z-[60] shadow-md">
      {/* ---------- Left: Contact Info ---------- */}
      <div className="flex flex-wrap items-center gap-3 sm:gap-4">
        <div className="flex items-center gap-2">
          <FaPhoneAlt className="text-[#1e90ff]" />
          <span>0113 468 8530</span>
        </div>
        <div className="flex items-center gap-2">
          <FaEnvelope className="text-[#1e90ff]" />
          <span>info@leedsprivatehospital.co.uk</span>
        </div>
      </div>

      {/* ---------- Right: Social Icons (Desktop Only) ---------- */}
      <div className="hidden sm:flex items-center gap-4">
        <FaFacebookF className="cursor-pointer hover:text-[#1e90ff]" />
        <FaWhatsapp className="cursor-pointer hover:text-[#25D366]" />
        <FaInstagram className="cursor-pointer hover:text-[#E1306C]" />
      </div>
    </div>
  );
};

export default TopHeading;
