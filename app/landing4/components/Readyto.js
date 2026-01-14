import Image from "next/image";
// Removed unused icons as they are not in the image
// import { FaGlobeAmericas, FaBuilding, FaStar } from "react-icons/fa";
// import { FaComputer } from "react-icons/fa6";

const ReadyToStartJourney = () => {
  return (
    // 1. Changed section background color to match the image
    <section className="bg-[#F5F1E8] py-24 px-6 sm:px-10 md:px-16 lg:px-24">
      {/* Fixed mx_auto to mx-auto */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="text-[#0D1B2A]">
          <div className="flex items-center gap-3 mb-3">
            {/* 2. Updated Subtitle Text and removed the line divider */}
            {/* Fixed text-[13px] to text-[13px] */}
            <span className="uppercase text-[#C29150] tracking-[0.25em] text-[13px] font-medium">UNPARALLELED AFTERCARE</span>
            {/* Removed the line div as it's not in the image */}
          </div>
          {/* 2. Updated Title Text and made it bold */}
          {/* Fixed text-[42px] sm:text-[54px] to text-[42px] sm:text-[54px] */}
          <h2 className="text-[42px] sm:text-[54px] leading-none mb-9 font-bold" style={{ fontFamily: '"DM Serif Display", serif' }}>Deciding to change the way you look takes courage & much consideration</h2>
          
          {/* 3. Updated Paragraph Content */}
          {/* Fixed text-[16px] to text-[16px] */}
          <p className="text-gray-700 text-[16px] leading-relaxed mb-5">We pledge our dedication to delivering exceptional assistance, guidance, and counsel throughout your entire journey. Whether guiding you through the surgical process, or extending our comprehensive aftercare, our commitment remains unwavering.</p>
          <p className="text-gray-700 text-[16px] leading-relaxed mb-10">Our website aims to give an insight into our surgical offerings and offer a glimpse into the remarkable backgrounds of our medical professionals and patient support teams. Rest assured, we stand ready at every juncture to address any inquiries you may pose.</p>
          
          {/* 4. Removed the grid of icons as it's not present in the image */}
          {/* Original code:
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="flex items-start gap-3"><FaGlobeAmericas className="text-[#C29150] text-[22px] mt-1" /><p className="text-[16px] text-[#0D1B2A] leading-snug">World class treatments & surgical techniques</p></div>
            <div className="flex items-start gap-3"><FaComputer className="text-[#C29150] text-[22px] mt-1" /><p className="text-[16px] text-[#0D1B2A] leading-snug">Free private online consultations with no obligation</p></div>
            <div className="flex items-start gap-3"><FaBuilding className="text-[#C29150] text-[22px] mt-1" /><p className="text-[16px] text-[#0D1B2A] leading-snug">Designed to high specifications with state of the art facilities</p></div>
            <div className="flex items-start gap-3"><FaStar className="text-[#C29150] text-[22px] mt-1" /><p className="text-[16px] text-[#0D1B2A] leading-snug">UK’s foremost private independent medical practice</p></div>
          </div>
          */}

          {/* 5. Added "BOOK CONSULTATION" button */}
          <button className="mt-6 text-[#0D1B2A] uppercase tracking-[0.25em] border-b-[2px] border-[#C29150] pb-1 hover:text-[#C29150] transition-all duration-300">BOOK CONSULTATION</button>
        </div>
        <div className="relative rounded-lg overflow-hidden">
          {/* 6. Updated Image Source (assuming doctors-image.webp is the correct file name) and styling */}
          <Image 
            src="/4aboutto.webp" // Assuming this is the image name based on the content
            alt="Two doctors standing" 
            width={700} 
            height={500} 
            className="object-cover w-full h-auto rounded-lg" // Removed shadow-md as it's not prominent in the image
            priority 
          />
        </div>
      </div>
    </section>
  );
};

export default ReadyToStartJourney;