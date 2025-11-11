import {
  FaPhoneAlt,
  FaEnvelope,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaFacebookF,
  FaInstagram,
} from "react-icons/fa";
import Image from "next/image";

const Footer = () => {
  return (
    <footer className="bg-[#0D1321] text-white pt-16 pb-8 px-6 sm:px-10 md:px-16 lg:px-24">
      {/* ---------- DESKTOP VIEW ONLY ---------- */}
      <div className="hidden md:grid max-w-7xl mx-auto grid-cols-1 md:grid-cols-4 gap-10 md:gap-16">
        {/* ---------- LOGO + CONTACT INFO ---------- */}
        <div>
          <div className="mb-6">
            <Image
              src="/Leeds-Private-Hospital-Logo-Copper-2.svg"
              alt="Leeds Private Hospital Logo"
              width={180}
              height={80}
              className="mb-4"
            />
          </div>

          <ul className="space-y-4 text-[15px] leading-relaxed text-gray-300 sm:text-[14px]">
            <li className="flex items-start gap-3">
              <FaPhoneAlt className="text-[#C29150] mt-[3px]" />
              0113 468 8530
            </li>
            <li className="flex items-start gap-3">
              <FaEnvelope className="text-[#C29150] mt-[3px]" />
              <span>info@leedsprivatehospital.co.uk</span>
            </li>
            <li className="flex items-start gap-3">
              <FaWhatsapp className="text-[#C29150] mt-[3px]" />
              0113 340 4205
            </li>
            <li className="flex items-start gap-3">
              <FaMapMarkerAlt className="text-[#C29150] mt-[3px]" />
              <span>
                Leeds Private Hospital <br /> Red Hall Lane, Leeds <br /> LS17
                8NB
              </span>
            </li>
          </ul>
        </div>

        {/* ---------- BROWSE COLUMN ---------- */}
        <div>
          <h4
            className="text-[#C29150] font-semibold text-[20px] mb-4 sm:text-[18px]"
            style={{ fontFamily: '"DM Serif Display", serif' }}
          >
            Browse
          </h4>

          <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-[15px] sm:text-[13.5px] text-gray-300 leading-relaxed">
            <span>Abdominoplasty</span>
            <span>Dermal Fillers</span>
            <span>Gynecomastia</span>
            <span>Profhilo</span>
            <span>Liposuction</span>
            <span>Toxin Injection</span>
            <span>Breast Augmentation</span>
            <span>Hydrafacial</span>
          </div>
        </div>

        {/* ---------- SECOND BROWSE COLUMN ---------- */}
        <div className="pt-4 md:pt-0">
          <div className="grid grid-cols-1 gap-y-2 text-[15px] sm:text-[13.5px] text-gray-300 leading-relaxed">
            <span>Ear Pinning / Folding</span>
            <span>Blepharoplasty</span>
            <span>Facelift</span>
            <span>Forehead Reduction</span>
            <span>Rhinoplasty</span>
          </div>
        </div>

        {/* ---------- LINKS COLUMN ---------- */}
        <div className="pt-4 md:pt-0">
          <div className="grid grid-cols-1 gap-y-2 text-[15px] sm:text-[13.5px] text-gray-300 leading-relaxed">
            <span>Home</span>
            <span>About</span>
            <span>Consultants</span>
            <span>Blog</span>
            <span>Contact</span>
            <span>Careers</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
