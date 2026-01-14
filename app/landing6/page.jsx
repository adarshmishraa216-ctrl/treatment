import React from "react";

import HeroSection from "./components/HeroSection";
import Bodyhair from"./components/Bodyhair";

import Benefits from "./components/Benefits";
import Beard from "./components/Beard";
import Key from "./components/Key";
import TrustBar from "./components/TrustBar";
import Nhs from "./components/Nhs";
import Feedback from "./components/Feedback";



export const metadata = {
  title: "Hair Transplant - The Hair Dr",
  description: "",
  icons: {
    icon: "/5-fevicon.png",       
    
  }
};

const Page = () => {
  return (
    <div>
      <HeroSection />
      <TrustBar />
      <Nhs />
      
     
      
      <Benefits />
      <Bodyhair/>
      <Beard/>
      <Key />
      
      <Feedback />
      
     
    </div>
  );
};

export default Page;