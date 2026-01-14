import React from "react";
import HeroSection from "./components/HeroSection";
import Procedure from "./components/Procedure";
import Facelift from "./components/Facelift";
import FaceRejuvenation from "./components/FaceRejuvenation";
import Benefits from "./components/Benefits";
import Key from "./components/Key";
import Faq from "./components/Faq";
import Feedback from "./components/Feedback";

import Consultant from "./components/Consultant";
import TrustBar from "./components/TrustBar";
import BeforeAfterGallery from "./components/BeforeAfterGallery";

export const metadata = {
  title: "Forehead Reduction - The Hair Dr",
  description: "",
  icons: {
    icon: "/5-fevicon.png",       // PNG
    
  }
};


const Page = () => {
  return (
    <div>
      <HeroSection />
      <TrustBar />
      
      <Facelift />
      <Procedure />
      <FaceRejuvenation />
      <BeforeAfterGallery />
      <Benefits />
      <Feedback />
      <Key/>
      <Faq/>
      
      
      <Consultant />
    </div>
  );
};

export default Page;