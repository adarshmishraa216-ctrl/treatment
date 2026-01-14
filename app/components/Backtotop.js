"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { FaArrowUp } from "react-icons/fa";

const BackToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [isCalendlyOpen, setIsCalendlyOpen] = useState(false);

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsCalendlyOpen(document.body.style.overflow === "hidden");
    });
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["style"],
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    setIsClicked(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => setIsClicked(false), 500);
  };

  const pathname = usePathname();

  // check for BOTH landing5 and landing6
  const isLanding5or6 =
    pathname?.startsWith("/landing5") || pathname?.startsWith("/landing6");

  // apply styles based on either page
  const btnStyle = { backgroundColor: isLanding5or6 ? "#40C1EC" : "#C29150" };
  const glowClass = isLanding5or6 ? "animate-glow-blue" : "animate-glow";

  return (
    <>
      <button
        onClick={scrollToTop}
        className={`sm:hidden fixed bottom-24 right-5 p-5 rounded-full shadow-[0_4px_15px_rgba(0,0,0,0.3)] transition-all duration-500 ease-in-out hover:opacity-90 hover:scale-110 ${
          isVisible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-10 pointer-events-none"
        } ${isClicked ? "animate-bounce-short" : ""} ${glowClass} ${
          isCalendlyOpen ? "z-0" : "z-[99999]"
        }`}
        style={btnStyle}
      >
        <FaArrowUp className="text-lg" />
      </button>

      <style jsx global>{`
        @keyframes glow {
          0%,
          100% {
            box-shadow: 0 0 10px rgba(194, 145, 80, 0.6),
              0 0 20px rgba(194, 145, 80, 0.3);
          }
          50% {
            box-shadow: 0 0 20px rgba(194, 145, 80, 0.8),
              0 0 30px rgba(194, 145, 80, 0.4);
          }
        }
        .animate-glow {
          animation: glow 2.5s ease-in-out infinite;
        }
        @keyframes glow-blue {
          0%,
          100% {
            box-shadow: 0 0 10px rgba(64, 193, 236, 0.6),
              0 0 20px rgba(64, 193, 236, 0.3);
          }
          50% {
            box-shadow: 0 0 20px rgba(64, 193, 236, 0.8),
              0 0 30px rgba(64, 193, 236, 0.4);
          }
        }
        .animate-glow-blue {
          animation: glow-blue 2.5s ease-in-out infinite;
        }
        @keyframes bounce-short {
          0% {
            transform: translateY(0) rotate(0deg);
          }
          30% {
            transform: translateY(-10px) rotate(-10deg);
          }
          60% {
            transform: translateY(5px) rotate(10deg);
          }
          100% {
            transform: translateY(0) rotate(0deg);
          }
        }
        .animate-bounce-short {
          animation: bounce-short 0.5s ease-in-out;
        }
      `}</style>
    </>
  );
};

export default BackToTopButton;
