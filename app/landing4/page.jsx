import React from "react";
import HeroSection from "./components/HeroSection";
import Procedure from "./components/Procedure";
import Facelift from "./components/Facelift";
import FaceRejuvenation from "./components/FaceRejuvenation";
import Benefits from "./components/Benefits";

import Key from "./components/Key";
import AboutYourSurgeon from "./components/AboutYourSurgeon";
import Feedback from "./components/Feedback";
import Readyto from "./components/Readyto";
import Consultant from "./components/Consultant";

import TrustBar from "./components/TrustBar";

export const metadata = {
  title: "Forehead reduction-forehead lowering-Leads private hospital",
  description: "Specialist rhinoplasty procedures with expert surgeons.",
};

const Page = () => {
  return (
    <div>
      <HeroSection />
      <TrustBar />
      <Procedure />
      
      <Facelift />
      <FaceRejuvenation />
      <Benefits />
      <Key />
      <AboutYourSurgeon />
      <Feedback />
      <Readyto />
      <Consultant />
      
    </div>
  );
};

export default Page;