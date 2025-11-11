import Image from "next/image";

const TrustBar = () => {
  return (
    <section className="bg-white py-8 px-6 sm:px-10 md:px-16 lg:px-24 border-t border-[#E5E5E5]">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Left copy */}
        <div className="text-center sm:text-left">
          <p className="uppercase tracking-[0.25em] text-[#C29150] text-[12px] mb-2">Trusted by patients</p>
          <h3
            className="text-[#0D1B2A] text-[22px] sm:text-[24px] font-normal"
            style={{ fontFamily: '"DM Serif Display", serif' }}
          >
            Rated 5-stars by leading healthcare platforms
          </h3>
        </div>

        {/* Logos */}
        <div className="flex items-center justify-center gap-8">
          <Image
            src="/doctify-logo-768x200.png.webp"
            alt="Doctify"
            width={160}
            height={60}
            className="opacity-90 hover:opacity-100 transition"
          />
          <Image
            src="/top-doctors-logo.png.webp"
            alt="Top Doctors"
            width={160}
            height={60}
            className="opacity-90 hover:opacity-100 transition"
          />
        </div>
      </div>
    </section>
  );
};

export default TrustBar;