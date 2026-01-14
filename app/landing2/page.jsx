import React from "react";
import HeroSection from "./components/HeroSection";
import Procedure from "./components/Procedure";
import Facelift from "./components/Facelift";
import FaceRejuvenation from "./components/FaceRejuvenation";
import Benefits from "./components/Benefits";
import Beforeandafter from "./components/Beforeandafter";
import Key from "./components/Key";
import AboutYourSurgeon from "./components/AboutYourSurgeon";
import Feedback from "./components/Feedback";
import Readyto from "./components/Readyto";
import Consultant from "./components/Consultant";
//import Footer from "./components/Footer";
import TrustBar from "./components/TrustBar";
import Faq from "./components/Faq"

export const metadata = {
  title: "Rhinoplasty | Leeds Private Hospital",
  description: "Specialist rhinoplasty procedures with expert surgeons.",
};

const Page = () => {
  return (
    <div>
      <HeroSection />
      <TrustBar />
      <Procedure />
      <Beforeandafter />
      <Facelift />
      <FaceRejuvenation />
      <Benefits />
      <Key />
      <Faq/>
      <AboutYourSurgeon />
      <Feedback />
      <Readyto />
      <Consultant />
      
    </div>
  );
};

export default Page;