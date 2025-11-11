"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";

const Navbar = () => {
  const [isAtTop, setIsAtTop] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setIsAtTop(window.scrollY <= 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed left-0 w-full z-50 transition-all duration-500 top-[36px] ${
        isAtTop ? "bg-transparent" : "bg-white shadow-md"
      }`}
    >
      <div
        className={`max-w-7xl mx-auto flex items-center justify-between px-6 transition-all duration-500 ${
          isAtTop ? "mt-2 py-3" : "mt-1 py-2"
        }`}
      >
        {/* ---------- Logo ---------- */}
        <div
          className={`flex items-center transition-all duration-500 ${
            isAtTop ? "scale-100" : "scale-90"
          }`}
        >
          <Image
            src="/Leeds-Private-Hospital-Logo-Copper-2.svg"
            alt="Logo"
            width={160}
            height={50}
            className="transition-all duration-500"
          />
        </div>

        {/* ---------- Nav Links ---------- */}
        <div
          className={`hidden sm:flex gap-6 text-sm font-medium transition-all duration-500 ${
            isAtTop ? "text-white text-[15px]" : "text-gray-900 text-[13px]"
          }`}
        >
          <a href="#" className="hover:text-[#C29150]">
            FACIAL SURGERY
          </a>
          <a href="#" className="hover:text-[#C29150]">
            BODY SURGERY
          </a>
          <a href="#" className="hover:text-[#C29150]">
            HAIR TRANSPLANT
          </a>
          <a href="#" className="hover:text-[#C29150]">
            MEDI SPA
          </a>
        </div>

        {/* ---------- Mobile Menu Button ---------- */}
        <button
          className={`sm:hidden border px-3 py-[5px] rounded transition-all duration-300 ${
            isAtTop
              ? "border-white text-white hover:bg-white hover:text-[#C29150]"
              : "border-[#C29150] text-[#C29150] hover:bg-[#C29150] hover:text-white"
          }`}
        >
          MENU
        </button>

        {/* ---------- Desktop Book Button ---------- */}
        <button
          className={`hidden sm:block border px-4 py-[6px] rounded transition-all duration-500 ${
            isAtTop
              ? "border-white text-white hover:bg-white hover:text-[#C29150] text-[14px]"
              : "border-[#C29150] text-[#C29150] hover:bg-[#C29150] hover:text-white text-[13px]"
          }`}
        >
          BOOK CONSULT
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
